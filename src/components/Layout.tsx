import { useState, type ReactNode } from 'react';
import { BRAND_ASSETS, buildWhatsAppUrl, type PageId } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface LayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId, options?: { scrollTo?: string }) => void;
  onAdvisorClick?: () => void;
  advisorHref?: string;
  whatsappContextMessage: string;
  children: ReactNode;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'packages', label: 'Tour Packages' },
  { id: 'flights-hotels', label: 'Flights & Hotels' },
  { id: 'visa-passport', label: 'Visa & Passport' },
];

export function Layout({
  currentPage,
  onNavigate,
  onAdvisorClick,
  advisorHref,
  whatsappContextMessage,
  children,
}: LayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleNavClick = (page: PageId, scrollTo?: string) => {
    setMobileNavOpen(false);
    onNavigate(page, scrollTo ? { scrollTo } : undefined);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Shared Header */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
          >
            <ResilientImage
              src={BRAND_ASSETS.logoUrl}
              alt="Velvet Routes Holidays"
              fallbackLabel="VR"
              className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-gold-accent shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-headline font-bold text-headline-sm md:text-headline-md text-light-primary leading-none tracking-tight whitespace-nowrap">
                Velvet Routes
              </span>
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-secondary uppercase tracking-widest mt-0.5 whitespace-nowrap">
                <span className="w-3 h-px bg-gold-accent" aria-hidden="true" />
                Holidays
                <span className="w-3 h-px bg-gold-accent" aria-hidden="true" />
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2 border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'border-light-primary text-light-primary'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {advisorHref ? (
              <a
                href={advisorHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md sm:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  support_agent
                </span>
                <span className="hidden sm:inline">Talk to an Advisor</span>
                <span className="sm:hidden">Advisor</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onAdvisorClick}
                className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md sm:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  support_agent
                </span>
                <span className="hidden sm:inline">Talk to an Advisor</span>
                <span className="sm:hidden">Advisor</span>
              </button>
            )}

            <button
              type="button"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileNavOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 rounded font-label text-label-lg transition-colors ${
                    isActive
                      ? 'bg-light-surface-container-low text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {children}

      {/* Shared Footer */}
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-auto">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <ResilientImage
                src={BRAND_ASSETS.logoUrl}
                alt="Velvet Routes Holidays"
                fallbackLabel="VR"
                className="h-10 w-10 rounded-full object-cover border-2 border-gold-accent shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-headline font-bold text-headline-md text-light-primary leading-none tracking-tight">
                  Velvet Routes
                </span>
                <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-secondary uppercase tracking-widest mt-0.5">
                  <span className="w-3 h-px bg-gold-accent" aria-hidden="true" />
                  Holidays
                  <span className="w-3 h-px bg-gold-accent" aria-hidden="true" />
                </span>
              </div>
            </div>
            <p className="text-body-sm text-light-on-surface-variant text-pretty">
              Where every travel starts with trust. Bespoke family holidays, enthusiast expeditions, flight &amp; hotel bookings, and complete visa &amp; passport concierge.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 items-start">
            <h4 className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
              Travel Services
            </h4>
            <button
              type="button"
              onClick={() => handleNavClick('packages')}
              className="text-body-sm text-light-on-surface-variant hover:text-light-primary text-left"
            >
              Customised Tour Packages
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('flights-hotels')}
              className="text-body-sm text-light-on-surface-variant hover:text-light-primary text-left"
            >
              Flight &amp; Hotel Booking
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('visa-passport')}
              className="text-body-sm text-light-on-surface-variant hover:text-light-primary text-left"
            >
              All Visa Services
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('visa-passport', 'passport-form-section')}
              className="text-body-sm text-light-on-surface-variant hover:text-light-primary text-left"
            >
              Passport Appointments
            </button>
          </div>

          <div className="md:col-span-5 flex flex-col gap-2">
            <h4 className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
              Concierge Desk
            </h4>
            <p className="text-body-sm text-light-on-surface-variant">
              Sastha Road, Thiruvambady, Thrissur, Kerala
            </p>
            <p className="font-mono text-mono-md text-light-primary tabular-nums">
              reservations@velvetrouteholidays.com · +918301814424
            </p>
            <p className="text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                photo_camera
              </span>
              <span>Instagram: @vr_velvetroutes</span>
            </p>
            <a
              href={buildWhatsAppUrl(whatsappContextMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-body-sm font-label text-success hover:underline self-start"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Concierge: +918301814424</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={buildWhatsAppUrl(whatsappContextMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Velvet Routes Holidays"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-success text-light-on-primary font-label text-label-md sm:text-label-lg shadow-lg hover:opacity-95 transition-opacity duration-150 whitespace-nowrap"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          chat
        </span>
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
