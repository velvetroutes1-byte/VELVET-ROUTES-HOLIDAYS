import { useCallback, useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { useAutocompleteSuggestions } from '../hooks/useAutocompleteSuggestions';
import { reportQuotaIfExceeded } from '../hooks/useMapsQuota';

export interface ResolvedPlaceDetails {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  viewport?: google.maps.LatLngBounds | null;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsURI?: string | null;
  primaryTypeDisplayName?: string | null;
}

export function toLatLngLiteral(
  loc: google.maps.LatLng | google.maps.LatLngLiteral | null | undefined,
): google.maps.LatLngLiteral | null {
  if (!loc) return null;
  const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
  const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;
  return { lat, lng };
}

interface PlaceAutocompleteInputProps {
  value: string;
  onChange: (value: string) => void;
  onPlaceSelect?: (place: ResolvedPlaceDetails) => void;
  placeholder?: string;
  includedPrimaryTypes?: string[];
  required?: boolean;
  iconName?: string;
  inputClassName?: string;
}

export function PlaceAutocompleteInput({
  value,
  onChange,
  onPlaceSelect,
  placeholder = 'Search city, landmark, or airport',
  includedPrimaryTypes,
  required = false,
  iconName,
  inputClassName,
}: PlaceAutocompleteInputProps) {
  const placesLib = useMapsLibrary('places');
  const [isOpen, setIsOpen] = useState(false);
  const [isFetchingDetails, setIsFetchingDetails] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { suggestions, isLoading, error, retry, resetSession } = useAutocompleteSuggestions(
    isOpen ? value : '',
    includedPrimaryTypes,
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionSelect = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;
      const predictionText = suggestion.placePrediction.text.text;
      onChange(predictionText);
      setIsOpen(false);

      const place = suggestion.placePrediction.toPlace();
      setIsFetchingDetails(true);
      try {
        await place.fetchFields({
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
        });

        const coords = toLatLngLiteral(place.location);
        if (coords && onPlaceSelect) {
          onPlaceSelect({
            id: place.id,
            displayName: place.displayName || predictionText,
            formattedAddress: place.formattedAddress || predictionText,
            location: coords,
            viewport: place.viewport ?? null,
            rating: place.rating ?? null,
            userRatingCount: place.userRatingCount ?? null,
            googleMapsURI: place.googleMapsURI ?? null,
            primaryTypeDisplayName: place.primaryTypeDisplayName ?? null,
          });
        }
        resetSession();
      } catch (err: unknown) {
        reportQuotaIfExceeded(err);
        console.error('Place detail fetch failed:', err);
      } finally {
        setIsFetchingDetails(false);
      }
    },
    [placesLib, onChange, onPlaceSelect, resetSession],
  );

  const baseInputClasses =
    inputClassName ??
    `w-full rounded border border-light-outline-variant bg-light-surface-container-lowest ${
      iconName ? 'pl-10 pr-3.5' : 'px-3.5'
    } py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none`;

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative flex items-center">
        {iconName && (
          <span
            aria-hidden="true"
            className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-lg pointer-events-none"
          >
            {iconName}
          </span>
        )}
        <input
          type="text"
          required={required}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            if (value.trim().length >= 2) setIsOpen(true);
          }}
          placeholder={placeholder}
          aria-autocomplete="list"
          aria-expanded={isOpen && suggestions.length > 0}
          className={baseInputClasses}
        />
        {(isLoading || isFetchingDetails) && (
          <span
            aria-hidden="true"
            className="material-symbols-outlined absolute right-3 text-light-outline text-title-md animate-spin pointer-events-none"
          >
            progress_activity
          </span>
        )}
      </div>

      {isOpen && (suggestions.length > 0 || error) && (
        <div className="absolute left-0 right-0 top-full mt-1 z-40 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden">
          {error ? (
            <div
              role="alert"
              className="px-3.5 py-2.5 text-body-sm text-light-on-error-container bg-light-error-container flex items-center justify-between gap-2"
            >
              <span>Unable to load place suggestions.</span>
              <button
                type="button"
                onClick={retry}
                className="font-label underline shrink-0"
              >
                Retry
              </button>
            </div>
          ) : (
            <ul role="listbox" className="max-h-60 overflow-y-auto divide-y divide-light-outline-variant/60">
              {suggestions.map((suggestion) => {
                const pred = suggestion.placePrediction;
                if (!pred) return null;
                return (
                  <li key={pred.placeId || pred.text.text}>
                    <button
                      type="button"
                      onClick={() => {
                        void handleSuggestionSelect(suggestion);
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-light-surface-container-low transition-colors flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-title-md text-light-primary mt-0.5 shrink-0"
                      >
                        location_on
                      </span>
                      <span className="text-body-sm text-light-on-surface leading-snug">
                        {pred.text.text}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
