import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { reportQuotaIfExceeded } from '../hooks/useMapsQuota';
import {
  PlaceAutocompleteInput,
  toLatLngLiteral,
  type ResolvedPlaceDetails,
} from './PlaceAutocompleteInput';

export interface QuickExploreTarget {
  label: string;
  query: string;
  isOffice?: boolean;
}

const DEFAULT_QUICK_TARGETS: QuickExploreTarget[] = [
  {
    label: 'Thrissur Concierge Desk',
    query: 'Thiruvambady, Thrissur, Kerala, India',
    isOffice: true,
  },
  { label: 'Swiss Alps · Zurich', query: 'Zurich, Switzerland' },
  { label: 'Kyoto Heritage', query: 'Kyoto, Japan' },
  { label: 'Bali · Ubud', query: 'Ubud, Bali, Indonesia' },
  { label: 'Cappadocia, Turkey', query: 'Goreme, Cappadocia, Turkey' },
];

interface DestinationExplorerMapProps {
  title?: string;
  subtitle?: string;
  externalQuery?: string | null;
  quickTargets?: QuickExploreTarget[];
  onPlanTripForPlace?: (placeName: string) => void;
}

interface PrimaryMarkerPinProps {
  place: ResolvedPlaceDetails;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

function PrimaryMarkerPin({ place, isOpen, onOpen, onClose }: PrimaryMarkerPinProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={onOpen}
      >
        <Pin background="#380732" borderColor="#C4983E" glyphColor="#EFBF61" scale={1.25} />
      </AdvancedMarker>
      {isOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={280} onCloseClick={onClose}>
          <div className="p-1 flex flex-col gap-1.5 font-body text-light-on-surface">
            <h4 className="font-headline font-bold text-title-md text-light-primary leading-tight">
              {place.displayName}
            </h4>
            <p className="text-body-sm text-light-on-surface-variant leading-snug">
              {place.formattedAddress}
            </p>
            {typeof place.rating === 'number' && (
              <p className="text-body-sm font-medium text-light-secondary tabular-nums">
                {place.rating.toFixed(1)} ★
                {place.userRatingCount ? ` (${place.userRatingCount.toLocaleString()} reviews)` : ''}
              </p>
            )}
            {place.googleMapsURI && (
              <a
                href={place.googleMapsURI}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-sm font-label text-light-primary underline"
              >
                Open in Google Maps
              </a>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface NearbyMarkerPinProps {
  place: ResolvedPlaceDetails;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

function NearbyMarkerPin({ place, isOpen, onOpen, onClose }: NearbyMarkerPinProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={onOpen}
      >
        <Pin background="#EFBF61" borderColor="#380732" glyphColor="#380732" scale={0.95} />
      </AdvancedMarker>
      {isOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onClose}>
          <div className="p-1 flex flex-col gap-1 font-body text-light-on-surface">
            <h4 className="font-title font-semibold text-body-md text-light-primary leading-tight">
              {place.displayName}
            </h4>
            {place.primaryTypeDisplayName && (
              <span className="text-body-sm text-light-secondary">
                {place.primaryTypeDisplayName}
              </span>
            )}
            <p className="text-body-sm text-light-on-surface-variant leading-snug">
              {place.formattedAddress}
            </p>
            {typeof place.rating === 'number' && (
              <p className="text-body-sm text-light-secondary tabular-nums">
                {place.rating.toFixed(1)} ★
                {place.userRatingCount ? ` (${place.userRatingCount.toLocaleString()})` : ''}
              </p>
            )}
            {place.googleMapsURI && (
              <a
                href={place.googleMapsURI}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-sm font-label text-light-primary underline"
              >
                View on Google Maps
              </a>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function DestinationExplorerMap({
  title = 'Explore Destinations & Our Concierge Desk',
  subtitle = 'Search any city, resort area, or our Thrissur concierge office on Google Maps to preview attractions and plan your custom itinerary.',
  externalQuery,
  quickTargets = DEFAULT_QUICK_TARGETS,
  onPlanTripForPlace,
}: DestinationExplorerMapProps) {
  const map = useMap('destination-explorer-map');
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();

  const [searchInput, setSearchInput] = useState('');
  const [selectedPlace, setSelectedPlace] = useState<ResolvedPlaceDetails | null>(null);
  const [nearbyPlaces, setNearbyPlaces] = useState<ResolvedPlaceDetails[]>([]);
  const [activeInfoId, setActiveInfoId] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingNearby, setIsLoadingNearby] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);

  const lastQueryKeyRef = useRef<string | null>(null);
  const lastNearbyKeyRef = useRef<string | null>(null);

  const focusMapOnPlace = useCallback(
    (place: ResolvedPlaceDetails) => {
      if (!map) return;
      if (place.viewport) {
        map.fitBounds(place.viewport);
      } else {
        map.panTo(place.location);
        map.setZoom(13);
      }
    },
    [map],
  );

  const searchPlaceByText = useCallback(
    async (queryText: string) => {
      const trimmed = queryText.trim();
      if (!trimmed || !placesLib) return;
      if (lastQueryKeyRef.current === trimmed && selectedPlace) {
        focusMapOnPlace(selectedPlace);
        return;
      }

      lastQueryKeyRef.current = trimmed;
      setIsSearching(true);
      setMapError(null);
      setNearbyPlaces([]);
      lastNearbyKeyRef.current = null;

      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: trimmed,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'viewport',
            'rating',
            'userRatingCount',
            'googleMapsURI',
            'primaryTypeDisplayName',
          ],
          maxResultCount: 1,
        });

        const first = places?.[0];
        const coords = toLatLngLiteral(first?.location);
        if (!first || !coords) {
          setMapError(`No matching location found for "${trimmed}".`);
          return;
        }

        const resolved: ResolvedPlaceDetails = {
          id: first.id,
          displayName: first.displayName || trimmed,
          formattedAddress: first.formattedAddress || trimmed,
          location: coords,
          viewport: first.viewport ?? null,
          rating: first.rating ?? null,
          userRatingCount: first.userRatingCount ?? null,
          googleMapsURI: first.googleMapsURI ?? null,
          primaryTypeDisplayName: first.primaryTypeDisplayName ?? null,
        };

        setSelectedPlace(resolved);
        setActiveInfoId(resolved.id);
        focusMapOnPlace(resolved);
      } catch (err: unknown) {
        reportQuotaIfExceeded(err);
        setMapError('Unable to look up this destination right now. Please try again shortly.');
      } finally {
        setIsSearching(false);
      }
    },
    [placesLib, selectedPlace, focusMapOnPlace],
  );

  useEffect(() => {
    if (externalQuery && placesLib) {
      setSearchInput(externalQuery);
      void searchPlaceByText(externalQuery);
    }
  }, [externalQuery, placesLib, searchPlaceByText]);

  const handlePlaceSelect = useCallback(
    (resolved: ResolvedPlaceDetails) => {
      lastQueryKeyRef.current = resolved.displayName;
      lastNearbyKeyRef.current = null;
      setMapError(null);
      setNearbyPlaces([]);
      setSelectedPlace(resolved);
      setActiveInfoId(resolved.id);
      focusMapOnPlace(resolved);
    },
    [focusMapOnPlace],
  );

  const handleFindNearby = useCallback(async () => {
    if (!placesLib || !selectedPlace) return;
    const nearbyKey = `${selectedPlace.id}`;
    if (lastNearbyKeyRef.current === nearbyKey) return;

    lastNearbyKeyRef.current = nearbyKey;
    setIsLoadingNearby(true);
    setMapError(null);

    try {
      const { places } = await placesLib.Place.searchNearby({
        locationRestriction: {
          center: selectedPlace.location,
          radius: 8000,
        },
        includedPrimaryTypes: ['tourist_attraction', 'lodging'],
        maxResultCount: 6,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'googleMapsURI',
          'primaryTypeDisplayName',
        ],
      });

      const resolvedNearby: ResolvedPlaceDetails[] = (places ?? [])
        .map<ResolvedPlaceDetails | null>((p) => {
          const coords = toLatLngLiteral(p.location);
          if (!coords) return null;
          return {
            id: p.id,
            displayName: p.displayName || 'Attraction',
            formattedAddress: p.formattedAddress || '',
            location: coords,
            rating: p.rating ?? null,
            userRatingCount: p.userRatingCount ?? null,
            googleMapsURI: p.googleMapsURI ?? null,
            primaryTypeDisplayName: p.primaryTypeDisplayName ?? null,
          };
        })
        .filter((item): item is ResolvedPlaceDetails => item !== null && item.id !== selectedPlace.id);

      setNearbyPlaces(resolvedNearby);
      if (resolvedNearby.length === 0) {
        setMapError('No nearby tourist attractions or hotels returned within 8 km.');
      }
    } catch (err: unknown) {
      reportQuotaIfExceeded(err);
      setMapError('Unable to load nearby attractions right now.');
    } finally {
      setIsLoadingNearby(false);
    }
  }, [placesLib, selectedPlace]);

  const apiUnavailable =
    apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <section className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 sm:p-8 flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {title}
          </h2>
          <p className="text-body-md text-light-on-surface-variant text-pretty">{subtitle}</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void searchPlaceByText(searchInput);
          }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-[440px]"
        >
          <PlaceAutocompleteInput
            value={searchInput}
            onChange={setSearchInput}
            onPlaceSelect={handlePlaceSelect}
            placeholder="Search destination or landmark..."
            iconName="search"
          />
          <button
            type="submit"
            disabled={isSearching || !searchInput.trim()}
            className="px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            {isSearching ? 'Locating...' : 'Locate'}
          </button>
        </form>
      </div>

      {/* Quick Destination Selectors */}
      <div className="flex flex-wrap items-center gap-2">
        {quickTargets.map((target) => {
          const isCurrent = selectedPlace?.displayName
            .toLowerCase()
            .includes(target.label.split('·')[0].trim().toLowerCase());
          return (
            <button
              key={target.label}
              type="button"
              onClick={() => {
                setSearchInput(target.query);
                void searchPlaceByText(target.query);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border font-label text-label-md whitespace-nowrap transition-colors ${
                isCurrent
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {target.isOffice ? 'storefront' : 'location_on'}
              </span>
              <span>{target.label}</span>
            </button>
          );
        })}
      </div>

      {mapError && (
        <div
          role="alert"
          className="rounded p-3 bg-light-error-container text-light-on-error-container text-body-sm"
        >
          {mapError}
        </div>
      )}

      {/* Map + Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container h-[380px] sm:h-[440px] w-full relative">
          {apiUnavailable ? (
            <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center gap-3">
              <span
                className="material-symbols-outlined text-display-md text-light-primary"
                aria-hidden="true"
              >
                map
              </span>
              <p className="font-headline text-headline-sm text-light-on-surface">
                Interactive map is currently unavailable
              </p>
              <p className="text-body-sm text-light-on-surface-variant max-w-md">
                Please check your Google Maps Platform API key configuration or network connection, or contact our concierge desk directly at +918301814424.
              </p>
            </div>
          ) : (
            <GoogleMap
              id="destination-explorer-map"
              mapId="DEMO_MAP_ID"
              defaultCenter={{ lat: 24, lng: 35 }}
              defaultZoom={2}
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              {selectedPlace && (
                <PrimaryMarkerPin
                  place={selectedPlace}
                  isOpen={activeInfoId === selectedPlace.id}
                  onOpen={() => setActiveInfoId(selectedPlace.id)}
                  onClose={() => setActiveInfoId(null)}
                />
              )}
              {nearbyPlaces.map((np) => (
                <NearbyMarkerPin
                  key={np.id}
                  place={np}
                  isOpen={activeInfoId === np.id}
                  onOpen={() => setActiveInfoId(np.id)}
                  onClose={() => setActiveInfoId(null)}
                />
              ))}
            </GoogleMap>
          )}
        </div>

        {/* Side Place Details & Nearby Highlights Panel */}
        <div className="lg:col-span-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4">
          {selectedPlace ? (
            <>
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-headline text-headline-md text-light-on-surface leading-tight">
                    {selectedPlace.displayName}
                  </h3>
                  {typeof selectedPlace.rating === 'number' && (
                    <span className="font-mono text-mono-md text-light-secondary shrink-0 tabular-nums">
                      {selectedPlace.rating.toFixed(1)} ★
                    </span>
                  )}
                </div>
                <p className="text-body-sm text-light-on-surface-variant">
                  {selectedPlace.formattedAddress}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={isLoadingNearby}
                    onClick={() => {
                      void handleFindNearby();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary font-label text-label-md hover:border-light-primary disabled:opacity-50 transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      attractions
                    </span>
                    <span>
                      {isLoadingNearby ? 'Finding highlights...' : 'Nearby Stays & Sights'}
                    </span>
                  </button>
                  {selectedPlace.googleMapsURI && (
                    <a
                      href={selectedPlace.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-body-sm font-label text-light-primary hover:underline"
                    >
                      <span>Google Maps</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        open_in_new
                      </span>
                    </a>
                  )}
                </div>

                {nearbyPlaces.length > 0 && (
                  <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                    <h4 className="font-label text-label-md text-light-on-surface">
                      Nearby Sights &amp; Stays ({nearbyPlaces.length})
                    </h4>
                    <ul className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
                      {nearbyPlaces.map((np) => (
                        <li key={np.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveInfoId(np.id);
                              map?.panTo(np.location);
                              map?.setZoom(14);
                            }}
                            className={`w-full text-left px-3 py-2 rounded border text-body-sm transition-colors ${
                              activeInfoId === np.id
                                ? 'border-light-primary bg-light-surface-container-low'
                                : 'border-light-outline-variant/70 hover:bg-light-surface-container-low'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-medium text-light-on-surface truncate">
                                {np.displayName}
                              </span>
                              {typeof np.rating === 'number' && (
                                <span className="font-mono text-body-sm text-light-secondary shrink-0 tabular-nums">
                                  {np.rating.toFixed(1)} ★
                                </span>
                              )}
                            </div>
                            {np.primaryTypeDisplayName && (
                              <span className="text-body-sm text-light-on-surface-variant">
                                {np.primaryTypeDisplayName}
                              </span>
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {onPlanTripForPlace && (
                <button
                  type="button"
                  onClick={() => onPlanTripForPlace(selectedPlace.displayName)}
                  className="w-full px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  Request Custom Quote Here
                </button>
              )}
            </>
          ) : (
            <div className="h-full flex flex-col justify-center gap-3 text-left">
              <span
                className="material-symbols-outlined text-headline-lg text-light-primary"
                aria-hidden="true"
              >
                travel_explore
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Select a destination to explore
              </h3>
              <p className="text-body-sm text-light-on-surface-variant text-pretty">
                Choose one of our featured travel hubs above—or search any city worldwide—to inspect live Google Maps details, nearby hotels, and landmarks.
              </p>
              <div className="pt-2 border-t border-light-outline-variant text-body-sm text-light-on-surface-variant">
                <span className="font-label text-light-primary block mb-1">
                  Thrissur Concierge Office
                </span>
                <span>Sastha Road, Thiruvambady, Thrissur, Kerala</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
