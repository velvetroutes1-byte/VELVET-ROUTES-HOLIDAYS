import { useEffect, useState, type FormEvent } from 'react';
import {
  PlaceAutocompleteInput,
  type ResolvedPlaceDetails,
} from '../components/PlaceAutocompleteInput';
import { RoutePreviewSection } from '../components/RoutePreviewSection';
import { buildWhatsAppUrl } from '../data/travelData';

interface FlightHotelViewProps {
  initialMode?: 'flights' | 'hotels';
  initialDestination?: string;
  initialDates?: string;
}

export function FlightHotelView({
  initialMode = 'flights',
  initialDestination = '',
  initialDates = '',
}: FlightHotelViewProps) {
  const [activeTab, setActiveTab] = useState<'flights' | 'hotels'>(initialMode);

  // Flight enquiry state
  const [flOrigin, setFlOrigin] = useState('');
  const [flOriginPlace, setFlOriginPlace] = useState<ResolvedPlaceDetails | null>(null);
  const [flDest, setFlDest] = useState(initialMode === 'flights' ? initialDestination : '');
  const [flDestPlace, setFlDestPlace] = useState<ResolvedPlaceDetails | null>(null);
  const [flDates, setFlDates] = useState(initialDates);
  const [flAdults, setFlAdults] = useState(2);
  const [flChildren, setFlChildren] = useState(1);
  const [flInfants, setFlInfants] = useState(0);
  const [flWaUrl, setFlWaUrl] = useState<string | null>(null);

  // Hotel enquiry state
  const [htOrigin, setHtOrigin] = useState('');
  const [htDest, setHtDest] = useState(initialMode === 'hotels' ? initialDestination : '');
  const [htDestPlace, setHtDestPlace] = useState<ResolvedPlaceDetails | null>(null);
  const [htDates, setHtDates] = useState(initialDates);
  const [htRooms, setHtRooms] = useState(1);
  const [htAdults, setHtAdults] = useState(2);
  const [htChildren, setHtChildren] = useState(1);
  const [htInfants, setHtInfants] = useState(0);
  const [htWaUrl, setHtWaUrl] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialDestination) {
      if (initialMode === 'hotels') {
        setHtDest(initialDestination);
      } else {
        setFlDest(initialDestination);
      }
    }
    if (initialDates) {
      setFlDates(initialDates);
      setHtDates(initialDates);
    }
  }, [initialDestination, initialDates, initialMode]);

  const handleSwitchPanel = (mode: 'flights' | 'hotels') => {
    setActiveTab(mode);
    const targetId = mode === 'hotels' ? 'panel-hotels' : 'panel-flights';
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFlightSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hello Velvet Routes Holidays, I would like a flight fare enquiry.\nOrigin: ${flOrigin.trim()}\nDestination: ${flDest.trim()}\nTravel Date(s): ${flDates.trim()}\nPax: ${flAdults} Adults, ${flChildren} Children, ${flInfants} Infants`;
    setFlWaUrl(buildWhatsAppUrl(msg));
  };

  const handleHotelSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hello Velvet Routes Holidays, I would like a hotel enquiry.\nOrigin: ${htOrigin.trim()}\nDestination: ${htDest.trim()}\nTravel Date(s): ${htDates.trim()}\nRooms Required: ${htRooms}\nPax: ${htAdults} Adults, ${htChildren} Children, ${htInfants} Infants`;
    setHtWaUrl(buildWhatsAppUrl(msg));
  };

  return (
    <main className="flex-1 max-w-[1280px] mx-auto px-6 sm:px-8 py-12 w-full flex flex-col gap-10">
      {/* Header + Mode Switcher */}
      <section className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-light-on-surface">
            Flight &amp; Hotel Enquiry
          </h1>
          <p className="text-body-md text-light-on-surface-variant">
            Share your route, travel dates, and family requirements—our desk sends best available fares &amp; stays directly on WhatsApp.
          </p>
        </div>

        <div className="shrink-0">
          <div
            role="tablist"
            aria-label="Enquiry type"
            className="inline-flex items-center gap-2 p-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'flights'}
              onClick={() => handleSwitchPanel('flights')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                activeTab === 'flights'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                flight
              </span>
              <span>Flight Enquiry</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'hotels'}
              onClick={() => handleSwitchPanel('hotels')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                activeTab === 'hotels'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                hotel
              </span>
              <span>Hotel Enquiry</span>
            </button>
          </div>
        </div>
      </section>

      {/* Flight Fare Enquiry Form */}
      <section
        id="panel-flights"
        className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
            Family &amp; Group Fares
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Request Flight Fares
          </h2>
          <p className="text-body-md text-light-on-surface-variant text-pretty">
            We check live airline inventory, adjacent family seating, extra baggage allowances, and flexible return options—no automated rate guesswork.
          </p>
          <ul className="flex flex-col gap-2 text-body-sm text-light-on-surface pt-2">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>One-way, round-trip &amp; multi-city routes</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>Infant bassinet &amp; child meal requests</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>Direct fare options sent to your WhatsApp</span>
            </li>
          </ul>
        </div>

        <form onSubmit={handleFlightSubmit} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Origin city / airport
            </span>
            <PlaceAutocompleteInput
              required
              value={flOrigin}
              onChange={setFlOrigin}
              onPlaceSelect={setFlOriginPlace}
              placeholder="e.g., Kochi (COK) or Mumbai (BOM)"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Destination city / airport
            </span>
            <PlaceAutocompleteInput
              required
              value={flDest}
              onChange={setFlDest}
              onPlaceSelect={setFlDestPlace}
              placeholder="e.g., Zurich (ZRH) or Dubai (DXB)"
            />
          </label>
          <label className="sm:col-span-2 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Travel date(s)</span>
            <input
              type="text"
              required
              value={flDates}
              onChange={(e) => setFlDates(e.target.value)}
              placeholder="e.g., 14 May 2027 – 22 May 2027 (or One-way)"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Adults (12+ yrs)
              </span>
              <input
                type="number"
                min={1}
                required
                value={flAdults}
                onChange={(e) => setFlAdults(Number(e.target.value) || 1)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Children (2–11 yrs)
              </span>
              <input
                type="number"
                min={0}
                required
                value={flChildren}
                onChange={(e) => setFlChildren(Math.max(0, Number(e.target.value) || 0))}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Infants (&lt;2 yrs)
              </span>
              <input
                type="number"
                min={0}
                required
                value={flInfants}
                onChange={(e) => setFlInfants(Math.max(0, Number(e.target.value) || 0))}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
          </div>

          {flWaUrl && (
            <div className="sm:col-span-2 rounded p-3 bg-light-tertiary-container text-light-on-tertiary-container text-body-sm flex items-center justify-between gap-2">
              <span>Your flight enquiry message is ready for WhatsApp.</span>
              <a
                href={flWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label underline shrink-0"
              >
                Open Chat
              </a>
            </div>
          )}

          <div className="sm:col-span-2 flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-success text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Send Flight Enquiry on WhatsApp</span>
            </button>
          </div>
        </form>
      </section>

      {/* Hotel Stay Enquiry Form */}
      <section
        id="panel-hotels"
        className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="self-start px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
            Vetted Family Stays
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Request Hotel Options
          </h2>
          <p className="text-body-md text-light-on-surface-variant text-pretty">
            Tell us your destination, travel dates, family size, and room count—we will curate interconnecting rooms, family suites, and resorts with breakfast.
          </p>
          <ul className="flex flex-col gap-2 text-body-sm text-light-on-surface pt-2">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>Interconnecting &amp; family suites</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>4-star boutique, 5-star &amp; private villas</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>Custom quotes sent directly on WhatsApp</span>
            </li>
          </ul>
        </div>

        <form onSubmit={handleHotelSubmit} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Origin / traveler city
            </span>
            <input
              type="text"
              required
              value={htOrigin}
              onChange={(e) => setHtOrigin(e.target.value)}
              placeholder="e.g., Kochi or Bengaluru"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Destination city / area
            </span>
            <PlaceAutocompleteInput
              required
              value={htDest}
              onChange={setHtDest}
              onPlaceSelect={setHtDestPlace}
              placeholder="e.g., Zurich, Bali Ubud, or Dubai"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Check-in &amp; check-out dates
            </span>
            <input
              type="text"
              required
              value={htDates}
              onChange={(e) => setHtDates(e.target.value)}
              placeholder="e.g., 14 May 2027 – 20 May 2027"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Number of rooms required
            </span>
            <input
              type="number"
              min={1}
              required
              value={htRooms}
              onChange={(e) => setHtRooms(Number(e.target.value) || 1)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Adults (12+ yrs)
              </span>
              <input
                type="number"
                min={1}
                required
                value={htAdults}
                onChange={(e) => setHtAdults(Number(e.target.value) || 1)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Children (2–11 yrs)
              </span>
              <input
                type="number"
                min={0}
                required
                value={htChildren}
                onChange={(e) => setHtChildren(Math.max(0, Number(e.target.value) || 0))}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Infants (&lt;2 yrs)
              </span>
              <input
                type="number"
                min={0}
                required
                value={htInfants}
                onChange={(e) => setHtInfants(Math.max(0, Number(e.target.value) || 0))}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
          </div>

          {htWaUrl && (
            <div className="sm:col-span-2 rounded p-3 bg-light-tertiary-container text-light-on-tertiary-container text-body-sm flex items-center justify-between gap-2">
              <span>Your hotel enquiry message is ready for WhatsApp.</span>
              <a
                href={htWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label underline shrink-0"
              >
                Open Chat
              </a>
            </div>
          )}

          <div className="sm:col-span-2 flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-success text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Send Hotel Enquiry on WhatsApp</span>
            </button>
          </div>
        </form>
      </section>

      <RoutePreviewSection
        originPlace={activeTab === 'flights' ? flOriginPlace : null}
        destinationPlace={activeTab === 'hotels' ? htDestPlace : flDestPlace}
      />
    </main>
  );
}
