import { useState, type FormEvent } from 'react';
import { DestinationExplorerMap } from '../components/DestinationExplorerMap';
import { PlaceAutocompleteInput } from '../components/PlaceAutocompleteInput';
import {
  BRAND_ASSETS,
  SIGNATURE_PACKAGES,
  type PageId,
  type TourPackage,
} from '../data/travelData';
import { ResilientImage } from '../components/ResilientImage';

export interface HeroSearchPayload {
  mode: 'packages' | 'flights' | 'hotels' | 'visa';
  query: string;
  dates: string;
  travelers: string;
}

interface HomepageViewProps {
  onNavigate: (
    page: PageId,
    options?: {
      scrollTo?: string;
      searchPayload?: HeroSearchPayload;
      packageToCustomise?: string;
    },
  ) => void;
  onOpenQuoteModal: (defaultDest?: string) => void;
}

type HeroTabMode = 'packages' | 'flights' | 'hotels' | 'visa';

const HERO_TAB_CONFIG: Record<
  HeroTabMode,
  { label: string; icon: string; destLabel: string; placeholder: string; targetPage: PageId }
> = {
  packages: {
    label: 'Tour Packages',
    icon: 'luggage',
    destLabel: 'Where do you want to travel?',
    placeholder: 'Switzerland, Kyoto, Bali, or Dubai',
    targetPage: 'packages',
  },
  flights: {
    label: 'Flights',
    icon: 'flight',
    destLabel: 'Departure & arrival cities',
    placeholder: 'New York (JFK) to Zurich (ZRH)',
    targetPage: 'flights-hotels',
  },
  hotels: {
    label: 'Hotels',
    icon: 'hotel',
    destLabel: 'City or resort area',
    placeholder: 'Lucerne, Kyoto, or Ubud',
    targetPage: 'flights-hotels',
  },
  visa: {
    label: 'Visa & Passport',
    icon: 'badge',
    destLabel: 'Destination country or passport service',
    placeholder: 'Schengen Visa, UK Visa, or Passport Renewal',
    targetPage: 'visa-passport',
  },
};

export function HomepageView({ onNavigate, onOpenQuoteModal }: HomepageViewProps) {
  const [heroTab, setHeroTab] = useState<HeroTabMode>('packages');
  const [destInput, setDestInput] = useState('');
  const [datesInput, setDatesInput] = useState('May 14 – May 22, 2027');
  const [travelersInput, setTravelersInput] = useState('2 Adults, 2 Children (Family)');

  const activeConfig = HERO_TAB_CONFIG[heroTab];

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    onNavigate(activeConfig.targetPage, {
      scrollTo:
        heroTab === 'hotels'
          ? 'panel-hotels'
          : heroTab === 'flights'
            ? 'panel-flights'
            : undefined,
      searchPayload: {
        mode: heroTab,
        query: destInput.trim(),
        dates: datesInput.trim(),
        travelers: travelersInput,
      },
    });
  };

  const handleCustomiseSignature = (pkg: TourPackage) => {
    onNavigate('packages', { packageToCustomise: pkg.customiserName });
  };

  return (
    <main className="flex-1 flex flex-col gap-16 pb-16">
      {/* Hero Section with Unified Search Dock */}
      <section className="relative">
        <div className="relative min-h-[480px] h-[520px] w-full overflow-hidden">
          <ResilientImage
            src={BRAND_ASSETS.heroAmalfiUrl}
            alt="Family overlooking the sunlit Amalfi coast at golden hour"
            fallbackLabel="Amalfi Coast · Family Journeys"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-light-scrim/80 via-light-scrim/55 to-light-scrim/20" />
          <div className="absolute inset-0 max-w-[1280px] mx-auto px-6 sm:px-8 flex flex-col justify-center gap-6">
            <div className="max-w-2xl flex flex-col gap-4">
              <span
                role="status"
                className="self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  verified
                </span>
                <span>Where Every Travel Starts With Trust</span>
              </span>
              <h1 className="font-display text-[36px] leading-[42px] sm:text-display-lg text-light-on-primary text-balance">
                Journeys crafted for every generation.
              </h1>
              <p className="text-body-md sm:text-body-lg text-light-on-primary-container text-pretty max-w-prose">
                Customised tour packages, seamless flight and hotel bookings, and end-to-end visa and passport appointments—managed by dedicated travel specialists.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('packages')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
                >
                  Explore Tour Packages
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-on-primary/50 bg-light-scrim/40 text-light-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-light-scrim/60 whitespace-nowrap"
                >
                  Request Custom Quote
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Booking & Search Dock */}
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 -mt-14 relative z-20">
          <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-6 shadow-md flex flex-col gap-5">
            <div>
              <div
                role="tablist"
                aria-label="Travel booking modes"
                className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant"
              >
                {(Object.keys(HERO_TAB_CONFIG) as HeroTabMode[]).map((mode) => {
                  const cfg = HERO_TAB_CONFIG[mode];
                  const isSelected = heroTab === mode;
                  return (
                    <button
                      key={mode}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      onClick={() => setHeroTab(mode)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {cfg.icon}
                      </span>
                      <span>{cfg.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleHeroSearch}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
            >
              <div className="md:col-span-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    {activeConfig.destLabel}
                  </span>
                  {heroTab === 'visa' ? (
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-lg"
                      >
                        explore
                      </span>
                      <input
                        type="text"
                        value={destInput}
                        onChange={(e) => setDestInput(e.target.value)}
                        placeholder={activeConfig.placeholder}
                        className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                      />
                    </div>
                  ) : (
                    <PlaceAutocompleteInput
                      value={destInput}
                      onChange={setDestInput}
                      placeholder={activeConfig.placeholder}
                      iconName="explore"
                    />
                  )}
                </label>
              </div>
              <div className="md:col-span-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Preferred dates
                  </span>
                  <input
                    type="text"
                    value={datesInput}
                    onChange={(e) => setDatesInput(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none tabular-nums"
                  />
                </label>
              </div>
              <div className="md:col-span-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Travelers
                  </span>
                  <select
                    value={travelersInput}
                    onChange={(e) => setTravelersInput(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    <option>2 Adults, 2 Children (Family)</option>
                    <option>2 Adults (Couple / Enthusiast)</option>
                    <option>4+ Adults (Multi-Gen Group)</option>
                    <option>Solo Explorer</option>
                  </select>
                </label>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    search
                  </span>
                  <span>Search</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 5 Core Services Overview */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 w-full flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Every travel detail, handled under one roof
            </h2>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              Whether you are coordinating a three-generation family holiday or a solo cultural deep-dive, our specialists manage routes, stays, and paperwork together.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuoteModal()}
            className="self-start md:self-auto inline-flex items-center gap-2 text-light-primary font-label text-label-lg hover:underline whitespace-nowrap"
          >
            <span>Plan a custom itinerary</span>
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('packages')}
            className="lg:col-span-2 h-full text-left rounded-lg bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col justify-between gap-4 transition-colors duration-150 hover:bg-light-surface-container-lowest hover:border-light-primary"
          >
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  luggage
                </span>
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                Customised Tour Packages
              </h3>
              <p className="text-body-sm text-light-on-surface-variant text-pretty">
                Tailor-made family &amp; enthusiast itineraries paced to your preferences.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-light-primary font-label text-label-md">
              Explore{' '}
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('flights-hotels', { scrollTo: 'panel-flights' })}
            className="lg:col-span-2 h-full text-left rounded-lg bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col justify-between gap-4 transition-colors duration-150 hover:bg-light-surface-container-lowest hover:border-light-primary"
          >
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  flight_takeoff
                </span>
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">Flight Booking</h3>
              <p className="text-body-sm text-light-on-surface-variant text-pretty">
                Flexible multi-city fares, adjacent family seating, and 24/7 rebooking support.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-light-primary font-label text-label-md">
              Search Fares{' '}
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('flights-hotels', { scrollTo: 'panel-hotels' })}
            className="lg:col-span-2 h-full text-left rounded-lg bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col justify-between gap-4 transition-colors duration-150 hover:bg-light-surface-container-lowest hover:border-light-primary"
          >
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  hotel
                </span>
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">Hotel Booking</h3>
              <p className="text-body-sm text-light-on-surface-variant text-pretty">
                Vetted family suites, interconnecting rooms, and boutique stays worldwide.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-light-primary font-label text-label-md">
              Browse Stays{' '}
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('visa-passport')}
            className="lg:col-span-3 h-full text-left rounded-lg bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col justify-between gap-4 transition-colors duration-150 hover:bg-light-surface-container-lowest hover:border-light-primary"
          >
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined" aria-hidden="true">
                  fact_check
                </span>
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">All Visa Services</h3>
              <p className="text-body-sm text-light-on-surface-variant text-pretty">
                Schengen, UK, US, UAE, Japan &amp; e-Visas with complete checklist review.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-light-primary font-label text-label-md">
              Check Eligibility{' '}
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate('visa-passport', { scrollTo: 'passport-form-section' })
            }
            className="lg:col-span-3 h-full text-left rounded-lg bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col justify-between gap-4 transition-colors duration-150 hover:bg-light-surface-container-lowest hover:border-light-primary"
          >
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined" aria-hidden="true">
                  event_available
                </span>
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                Passport Appointment
              </h3>
              <p className="text-body-sm text-light-on-surface-variant text-pretty">
                Priority appointment scheduling for fresh, minor, and renewal passports.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-light-primary font-label text-label-md">
              Book Slot{' '}
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Curated Family & Enthusiast Tour Packages */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 w-full flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Signature Customisable Packages
            </h2>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              Start from a proven route and adapt hotels, pace, or excursions with our team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('packages')}
            className="self-start md:self-auto px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap"
          >
            View All 17 Packages
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SIGNATURE_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <ResilientImage
                    src={pkg.imageUrl}
                    alt={pkg.imageAlt}
                    fallbackLabel={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full font-label text-label-sm ${
                      pkg.badgeTone === 'gold'
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'bg-light-primary text-light-on-primary'
                    }`}
                  >
                    {pkg.badgeText}
                  </span>
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-body-sm text-light-on-surface-variant tabular-nums">
                    <span>{pkg.duration}</span>
                    <span>{pkg.route}</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {pkg.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant text-pretty">
                    {pkg.description}
                  </p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                <span className="font-mono text-mono-md text-light-primary">
                  Custom Quote
                </span>
                <button
                  type="button"
                  onClick={() => handleCustomiseSignature(pkg)}
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
                >
                  Customise Trip
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Visa & Passport Fast-Track Banner */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 w-full">
        <div className="rounded-xl bg-light-primary text-light-on-primary p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              Zero-Stress Paperwork
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-primary text-balance">
              All Visa Services &amp; Passport Appointments
            </h2>
            <p className="text-body-lg text-light-on-primary-container text-pretty">
              Avoid embassy rejections and slot delays. Our visa desk handles Schengen, UK, US, Australia, and Japan filings alongside priority passport renewal appointments.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('visa-passport')}
                className="px-6 py-3 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
              >
                Open Visa &amp; Passport Hub
              </button>
              <button
                type="button"
                onClick={() => onOpenQuoteModal('Visa & Document Review')}
                className="px-6 py-3 rounded border border-light-on-primary/40 text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
              >
                Book Document Review
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-light-primary-container p-5 flex flex-col gap-1">
              <span className="font-headline text-display-md text-light-secondary-container tabular-nums">
                65+
              </span>
              <span className="text-body-sm text-light-on-primary-container">
                Countries with active visa desks
              </span>
            </div>
            <div className="rounded-lg bg-light-primary-container p-5 flex flex-col gap-1">
              <span className="font-headline text-display-md text-light-secondary-container tabular-nums">
                24/7
              </span>
              <span className="text-body-sm text-light-on-primary-container">
                Live trip &amp; flight desk support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Destinations & Concierge Map */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 w-full">
        <DestinationExplorerMap
          onPlanTripForPlace={(placeName) => onOpenQuoteModal(placeName)}
        />
      </div>

      {/* Verified Rating & Traveler Reviews */}
      <section className="max-w-[1280px] mx-auto px-6 sm:px-8 w-full flex flex-col gap-6">
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                star
              </span>
              <span>5.0 / 5.0 · 12 Verified Reviews</span>
            </div>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Trusted by families &amp; travelers
            </h2>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              Rated 5.0 stars for Velvet Routes Holidays. Every itinerary, flight, hotel, and visa file is backed by real human support.
            </p>
          </div>

          <div className="lg:col-span-7">
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-light-secondary" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <span
                      key={starIndex}
                      className="material-symbols-outlined material-symbols-filled text-title-lg"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <span className="text-body-sm text-light-on-surface-variant">
                  Verified Traveler Review
                </span>
              </div>
              <p className="text-body-lg text-light-on-surface text-pretty">
                “Our trip to Kashmir with Velvet Routes was simply magical. Every detail was taken care of, from comfortable stays to guided tours. The team made sure we felt safe, relaxed, and enjoyed every moment. Truly a lifetime experience!”
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                <span className="font-title text-title-md text-light-primary">Rohan Singh</span>
                <span className="text-body-sm text-light-on-surface-variant">
                  Kashmir Family Tour
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
