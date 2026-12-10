import { useEffect, useState, type FormEvent } from 'react';
import { DestinationExplorerMap } from '../components/DestinationExplorerMap';
import { ALL_TOUR_PACKAGES, buildWhatsAppUrl } from '../data/travelData';
import { ResilientImage } from '../components/ResilientImage';

interface TourPackagesViewProps {
  initialPackageToCustomise?: string | null;
  initialSearchQuery?: string;
  initialTravelers?: string;
  onClearInitialCustomiser?: () => void;
}

type FilterCategory = 'all' | 'family' | 'enthusiast';

export function TourPackagesView({
  initialPackageToCustomise,
  initialSearchQuery = '',
  initialTravelers = '2 Adults, 2 Children',
  onClearInitialCustomiser,
}: TourPackagesViewProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [searchTerm, setSearchTerm] = useState(initialSearchQuery);
  const [mapQuery, setMapQuery] = useState<string | null>(null);
  const [showMapPanel, setShowMapPanel] = useState(false);

  // Customiser modal state
  const [customiserPkg, setCustomiserPkg] = useState<string | null>(
    initialPackageToCustomise || null,
  );
  const [hotelTier, setHotelTier] = useState('4-Star Family Boutique');
  const [travelers, setTravelers] = useState(initialTravelers || '2 Adults, 2 Children');
  const [addons, setAddons] = useState('Yes — Include round-trip flights & visa filing');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialPackageToCustomise) {
      setCustomiserPkg(initialPackageToCustomise);
      setWhatsappUrl(null);
    }
  }, [initialPackageToCustomise]);

  useEffect(() => {
    if (initialSearchQuery) {
      setSearchTerm(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  const openCustomiser = (pkgName: string) => {
    setCustomiserPkg(pkgName);
    setWhatsappUrl(null);
  };

  const closeCustomiser = () => {
    setCustomiserPkg(null);
    setWhatsappUrl(null);
    onClearInitialCustomiser?.();
  };

  const handleCustomiserSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customiserPkg) return;
    const msg = `Hello Velvet Routes Holidays, I would like to customise: ${customiserPkg}\nHotel Tier: ${hotelTier}\nTravelers: ${travelers.trim()}\nAdd-ons: ${addons}`;
    setWhatsappUrl(buildWhatsAppUrl(msg));
  };

  const filteredPackages = ALL_TOUR_PACKAGES.filter((pkg) => {
    const matchesCategory = activeFilter === 'all' || pkg.category === activeFilter;
    if (!matchesCategory) return false;
    if (!searchTerm.trim()) return true;
    const q = searchTerm.trim().toLowerCase();
    return (
      pkg.title.toLowerCase().includes(q) ||
      pkg.route.toLowerCase().includes(q) ||
      pkg.description.toLowerCase().includes(q)
    );
  });

  return (
    <main className="flex-1 max-w-[1280px] mx-auto px-6 sm:px-8 py-12 w-full flex flex-col gap-10">
      {/* Page Header + Audience Filter Tabs */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-light-on-surface text-balance">
              Customised Tour Packages
            </h1>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Every itinerary is a starting blueprint—adjust hotel tiers, kid-friendly activities, private transfers, or travel dates with zero planning friction.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openCustomiser('Build From Scratch')}
            className="self-start md:self-auto px-5 py-3 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
          >
            Build Trip From Scratch
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-1">
          <div role="tablist" aria-label="Traveler collections" className="flex flex-wrap items-center gap-6">
            <button
              role="tab"
              type="button"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`pb-3 border-b-2 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                activeFilter === 'all'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              All Packages (17)
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeFilter === 'family'}
              onClick={() => setActiveFilter('family')}
              className={`pb-3 border-b-2 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                activeFilter === 'family'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Family Holidays
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeFilter === 'enthusiast'}
              onClick={() => setActiveFilter('enthusiast')}
              className={`pb-3 border-b-2 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                activeFilter === 'enthusiast'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Travel Enthusiasts
            </button>
          </div>
            <div className="flex items-center gap-3 pb-2">
              {searchTerm.trim() && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="inline-flex items-center gap-1 text-body-sm font-label text-light-primary hover:underline"
                >
                  <span>Filtered by “{searchTerm.trim()}” · Clear</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowMapPanel((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-md hover:border-light-primary transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  map
                </span>
                <span>{showMapPanel ? 'Hide Route Map' : 'Explore Route Map'}</span>
              </button>
              <span className="hidden sm:inline text-body-sm text-light-on-surface-variant">
                Flights &amp; visa assistance optional on every route
              </span>
            </div>
          </div>
        </section>

      {showMapPanel && (
        <div id="packages-map-panel">
          <DestinationExplorerMap
            title="Package Destination & Route Map"
            subtitle="Inspect any package's region, nearby attractions, and stays directly on Google Maps."
            externalQuery={mapQuery}
            onPlanTripForPlace={(placeName) => openCustomiser(placeName)}
          />
        </div>
      )}

      {/* Package Grid (17 Packages) */}
      {filteredPackages.length === 0 ? (
        <section className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-10 text-center flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-display-md text-light-primary" aria-hidden="true">
            explore
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            No preset itinerary matched “{searchTerm}”
          </h2>
          <p className="text-body-md text-light-on-surface-variant max-w-md">
            Our specialists design bespoke routes for any destination worldwide. Start a custom request or clear the filter to view all 17 curated routes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
            >
              Show All 17 Packages
            </button>
            <button
              type="button"
              onClick={() => openCustomiser(searchTerm || 'Bespoke Itinerary')}
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
            >
              Build Custom Route for “{searchTerm}”
            </button>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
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
                <div className="p-5 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 text-body-sm text-light-on-surface-variant tabular-nums">
                    <span>{pkg.duration}</span>
                    <span>{pkg.route}</span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {pkg.title}
                  </h2>
                  <p className="text-body-sm text-light-on-surface-variant text-pretty">
                    {pkg.description}
                  </p>
                </div>
              </div>
              <footer className="px-5 py-4 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-mono-md text-light-primary tabular-nums truncate">
                  {pkg.startingPrice}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={`View ${pkg.title} on Google Maps`}
                    onClick={() => {
                      setShowMapPanel(true);
                      setMapQuery(`${pkg.title}, ${pkg.route.replace(/·/g, ',')}`);
                      requestAnimationFrame(() => {
                        document
                          .getElementById('packages-map-panel')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      });
                    }}
                    className="inline-flex items-center justify-center p-2 rounded border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      map
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openCustomiser(pkg.customiserName)}
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
                  >
                    Customise
                  </button>
                </div>
              </footer>
            </article>
          ))}
        </section>
      )}

      {/* Package Customiser Modal */}
      {customiserPkg && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="customiser-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCustomiser();
          }}
        >
          <div className="w-full max-w-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="customiser-title" className="font-headline text-headline-md text-light-on-surface">
                  Customise: {customiserPkg}
                </h3>
                <p className="text-body-sm text-light-on-surface-variant">
                  Tailor dates, hotel tier, and add-ons—send directly to our advisors on WhatsApp.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={closeCustomiser}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleCustomiserSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Hotel tier</span>
                  <select
                    value={hotelTier}
                    onChange={(e) => setHotelTier(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    <option>4-Star Family Boutique</option>
                    <option>5-Star Luxury Suites</option>
                    <option>Private Villa / Chalet</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Travelers</span>
                  <input
                    type="text"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Include flights &amp; visa concierge?
                </span>
                <select
                  value={addons}
                  onChange={(e) => setAddons(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option>Yes — Include round-trip flights &amp; visa filing</option>
                  <option>Flights only + land package</option>
                  <option>Land package only</option>
                </select>
              </label>

              {whatsappUrl && (
                <div className="rounded p-3 bg-light-tertiary-container text-light-on-tertiary-container text-body-sm flex items-center justify-between gap-3">
                  <span>Your customised package details are ready for WhatsApp.</span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label underline shrink-0"
                  >
                    Open Chat
                  </a>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeCustomiser}
                  className="px-4 py-2.5 rounded border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low whitespace-nowrap"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-success text-light-on-primary font-label text-label-lg hover:opacity-95 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>Send on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
