import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { reportQuotaIfExceeded } from '../hooks/useMapsQuota';
import { type ResolvedPlaceDetails } from './PlaceAutocompleteInput';

interface RoutePreviewSectionProps {
  originPlace: ResolvedPlaceDetails | null;
  destinationPlace: ResolvedPlaceDetails | null;
}

interface RouteMetrics {
  distanceKm: string;
  durationLabel: string;
}

function formatDuration(durationMillis: number): string {
  const totalMinutes = Math.round(durationMillis / 60000);
  if (totalMinutes < 60) return `${totalMinutes} mins`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} hr ${mins} min` : `${hours} hr`;
}

function PinWithInfo({
  place,
  bg,
  border,
  glyph,
}: {
  place: ResolvedPlaceDetails;
  bg: string;
  border: string;
  glyph: string;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={() => setOpen(true)}
      >
        <Pin background={bg} borderColor={border} glyphColor={glyph} scale={1.15} />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow anchor={marker} maxWidth={240} onCloseClick={() => setOpen(false)}>
          <div className="p-1 font-body text-light-on-surface">
            <div className="font-headline font-bold text-title-md text-light-primary">
              {place.displayName}
            </div>
            <div className="text-body-sm text-light-on-surface-variant">
              {place.formattedAddress}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function RoutePreviewSection({
  originPlace,
  destinationPlace,
}: RoutePreviewSectionProps) {
  const map = useMap('booking-route-map');
  const routesLib = useMapsLibrary('routes');
  const coreLib = useMapsLibrary('core');

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;
  } | null>(null);

  const [metrics, setMetrics] = useState<RouteMetrics | null>(null);
  const [routeNote, setRouteNote] = useState<string | null>(null);
  const [isComputing, setIsComputing] = useState(false);

  const originKey = originPlace ? `${originPlace.location.lat},${originPlace.location.lng}` : '';
  const destKey = destinationPlace
    ? `${destinationPlace.location.lat},${destinationPlace.location.lng}`
    : '';

  useEffect(() => {
    if (!map) return;

    if (destinationPlace && !originPlace) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      setMetrics(null);
      setRouteNote(null);
      if (destinationPlace.viewport) {
        map.fitBounds(destinationPlace.viewport);
      } else {
        map.panTo(destinationPlace.location);
        map.setZoom(11);
      }
      return;
    }

    if (originPlace && !destinationPlace) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      setMetrics(null);
      setRouteNote(null);
      if (originPlace.viewport) {
        map.fitBounds(originPlace.viewport);
      } else {
        map.panTo(originPlace.location);
        map.setZoom(11);
      }
    }
  }, [map, originPlace, destinationPlace]);

  useEffect(() => {
    if (!originKey || !destKey || !originPlace || !destinationPlace) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      inFlightRef.current = null;
      setMetrics(null);
      setRouteNote(null);
      setIsComputing(false);
      return;
    }

    if (!routesLib || !map || !coreLib) return;

    const requestKey = `${originKey}->${destKey}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    const reuse = inFlightRef.current?.key === requestKey;
    let activePromise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;

    if (reuse && inFlightRef.current) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      activePromise = routesLib.Route.computeRoutes({
        origin: originPlace.location,
        destination: destinationPlace.location,
        travelMode: 'DRIVING',
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      });
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    setIsComputing(true);
    setRouteNote(null);

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;
        setIsComputing(false);

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          setMetrics(null);
          setRouteNote('International or air corridor — showing origin and destination pins.');
          const bounds = new coreLib.LatLngBounds();
          bounds.extend(originPlace.location);
          bounds.extend(destinationPlace.location);
          map.fitBounds(bounds);
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((pl: google.maps.Polyline) => {
          pl.setOptions({ strokeColor: '#380732', strokeWeight: 5 });
          pl.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport);
        }

        const distanceMeters = primaryRoute.distanceMeters ?? 0;
        const durationMillis = primaryRoute.durationMillis ?? 0;
        setMetrics({
          distanceKm: `${(distanceMeters / 1000).toFixed(0)} km`,
          durationLabel: formatDuration(durationMillis),
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;
        setIsComputing(false);
        setMetrics(null);
        reportQuotaIfExceeded(err);
        setRouteNote('Showing origin and destination pins on Google Maps.');
        const bounds = new coreLib.LatLngBounds();
        bounds.extend(originPlace.location);
        bounds.extend(destinationPlace.location);
        map.fitBounds(bounds);
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, coreLib, map, originKey, destKey, originPlace, destinationPlace]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  if (!originPlace && !destinationPlace) return null;

  return (
    <section className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Route &amp; Destination Map Preview
          </h2>
          <p className="text-body-sm text-light-on-surface-variant">
            {originPlace && destinationPlace
              ? `${originPlace.displayName} → ${destinationPlace.displayName}`
              : (destinationPlace ?? originPlace)?.formattedAddress}
          </p>
        </div>

        {isComputing ? (
          <span className="font-mono text-mono-md text-light-primary">Calculating route...</span>
        ) : metrics ? (
          <div className="flex items-center gap-3 font-mono text-mono-md text-light-primary tabular-nums">
            <span>{metrics.distanceKm} driving</span>
            <span aria-hidden="true">·</span>
            <span>{metrics.durationLabel}</span>
          </div>
        ) : routeNote ? (
          <span className="text-body-sm text-light-on-surface-variant">{routeNote}</span>
        ) : null}
      </div>

      <div className="rounded-lg overflow-hidden border border-light-outline-variant h-[320px] w-full">
        <GoogleMap
          id="booking-route-map"
          mapId="DEMO_MAP_ID"
          defaultCenter={
            destinationPlace?.location ?? originPlace?.location ?? { lat: 24, lng: 35 }
          }
          defaultZoom={6}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          {originPlace && (
            <PinWithInfo
              place={originPlace}
              bg="#380732"
              border="#C4983E"
              glyph="#EFBF61"
            />
          )}
          {destinationPlace && (
            <PinWithInfo
              place={destinationPlace}
              bg="#EFBF61"
              border="#380732"
              glyph="#380732"
            />
          )}
        </GoogleMap>
      </div>
    </section>
  );
}
