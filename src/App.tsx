import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Layout } from './components/Layout';
import { QuoteModal } from './components/QuoteModal';
import { buildWhatsAppUrl, type PageId } from './data/travelData';
import { FlightHotelView } from './views/FlightHotelView';
import { HomepageView, type HeroSearchPayload } from './views/HomepageView';
import { TourPackagesView } from './views/TourPackagesView';
import { VisaPassportView } from './views/VisaPassportView';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Velvet Routes Holidays — Curated Family & Enthusiast Travel',
  packages: 'Custom Tour Packages — Velvet Routes Holidays',
  'flights-hotels': 'Flight & Hotel Booking — Velvet Routes Holidays',
  'visa-passport': 'Visa & Passport Services — Velvet Routes Holidays',
};

const WHATSAPP_CONTEXT: Record<PageId, string> = {
  home: 'Hello Velvet Routes Holidays, I would like to enquire about a holiday package.',
  packages: 'Hello Velvet Routes Holidays, I would like to customise a tour package.',
  'flights-hotels':
    'Hello Velvet Routes Holidays, I would like help booking flights or hotels.',
  'visa-passport':
    'Hello Velvet Routes Holidays, I need help with a visa or passport appointment.',
};

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'packages' || hash === 'flights-hotels' || hash === 'visa-passport') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteDefaultDest, setQuoteDefaultDest] = useState('');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Cross-page navigation payloads
  const [packageToCustomise, setPackageToCustomise] = useState<string | null>(null);
  const [searchPayload, setSearchPayload] = useState<HeroSearchPayload | null>(null);
  const [flightHotelInitialMode, setFlightHotelInitialMode] = useState<'flights' | 'hotels'>(
    'flights',
  );

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (
    page: PageId,
    options?: {
      scrollTo?: string;
      searchPayload?: HeroSearchPayload;
      packageToCustomise?: string;
    },
  ) => {
    if (options?.searchPayload) {
      setSearchPayload(options.searchPayload);
      if (options.searchPayload.mode === 'hotels') {
        setFlightHotelInitialMode('hotels');
      } else if (options.searchPayload.mode === 'flights') {
        setFlightHotelInitialMode('flights');
      }
    } else if (!options?.scrollTo) {
      setSearchPayload(null);
    }

    if (options?.scrollTo === 'panel-hotels') {
      setFlightHotelInitialMode('hotels');
    } else if (options?.scrollTo === 'panel-flights') {
      setFlightHotelInitialMode('flights');
    }

    if (options?.packageToCustomise) {
      setPackageToCustomise(options.packageToCustomise);
    }

    setCurrentPage(page);
    const nextHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }

    requestAnimationFrame(() => {
      if (options?.scrollTo) {
        const el = document.getElementById(options.scrollTo);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const handleOpenQuoteModal = (defaultDest = '') => {
    setQuoteDefaultDest(defaultDest);
    setQuoteModalOpen(true);
  };

  const getAdvisorAction = () => {
    if (currentPage === 'home') {
      return { onAdvisorClick: () => handleOpenQuoteModal() };
    }
    if (currentPage === 'packages') {
      return { onAdvisorClick: () => setPackageToCustomise('Bespoke Itinerary') };
    }
    if (currentPage === 'flights-hotels') {
      return {
        advisorHref: buildWhatsAppUrl(
          'Hello Velvet Routes Holidays, I would like help booking flights or hotels.',
        ),
      };
    }
    return {
      onAdvisorClick: () => {
        document
          .getElementById('passport-form-section')
          ?.scrollIntoView({ behavior: 'smooth' });
      },
    };
  };

  const advisorProps = getAdvisorAction();

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={['places', 'marker', 'routes']}
      language="en"
      region="IN"
    >
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Layout
        currentPage={currentPage}
        onNavigate={navigate}
        whatsappContextMessage={WHATSAPP_CONTEXT[currentPage]}
        {...advisorProps}
      >
        {currentPage === 'home' && (
          <HomepageView
            onNavigate={navigate}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        )}
        {currentPage === 'packages' && (
          <TourPackagesView
            initialPackageToCustomise={packageToCustomise}
            initialSearchQuery={
              searchPayload?.mode === 'packages' ? searchPayload.query : ''
            }
            initialTravelers={searchPayload?.travelers}
            onClearInitialCustomiser={() => setPackageToCustomise(null)}
          />
        )}
        {currentPage === 'flights-hotels' && (
          <FlightHotelView
            initialMode={flightHotelInitialMode}
            initialDestination={
              searchPayload &&
              (searchPayload.mode === 'flights' || searchPayload.mode === 'hotels')
                ? searchPayload.query
                : ''
            }
            initialDates={searchPayload?.dates || ''}
          />
        )}
        {currentPage === 'visa-passport' && (
          <VisaPassportView
            initialQuery={searchPayload?.mode === 'visa' ? searchPayload.query : ''}
          />
        )}
      </Layout>

      <QuoteModal
        key={quoteDefaultDest + String(quoteModalOpen)}
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        defaultDestination={quoteDefaultDest}
      />
    </APIProvider>
  );
}
