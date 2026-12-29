import { useEffect, useRef, useState } from 'react';
import { ConfigProvider } from './context/ConfigContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar, type PageView } from './components/Navbar';
import {
  HeroCalculator,
  type CalculatorBookingPayload,
} from './components/HeroCalculator';
import { RoutesPricing } from './components/RoutesPricing';
import { FleetSection } from './components/FleetSection';
import { DestinationsSection } from './components/DestinationsSection';
import { StandardsAndFaq } from './components/StandardsAndFaq';
import { Footer } from './components/Footer';
import { FloatingContactBar } from './components/FloatingContactBar';
import {
  BookingModal,
  ConfirmationModal,
  type BookingPrefill,
  type ConfirmedBookingData,
} from './components/BookingModal';
import { DemoSettingsModal } from './components/DemoSettingsModal';
import {
  AllDestinationsPage,
  DestinationDetailPage,
} from './components/DestinationPages';
import { BlogDetailPage, BlogsPage } from './components/BlogPages';
import { PoliciesPage, type PolicyTab } from './components/PoliciesPage';
import { DESTINATIONS_DATA, type DestinationGuide } from './data/destinationsData';
import { BLOGS_DATA } from './data/blogsData';
import type { FleetVehicle, PopularRoute } from './data/taxiData';
import type { VehicleClass } from './utils/fareCalculator';

interface RouteState {
  page: PageView;
  destId: string;
  blogId: string;
  policyTab: PolicyTab;
  section?: string;
}

const DEFAULT_DEST_ID = 'ooty';
const DEFAULT_BLOG_ID = BLOGS_DATA[0].id;
const VALID_POLICY_TABS: PolicyTab[] = ['cancellation', 'privacy', 'terms'];

function parseHashRoute(hash: string): RouteState {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean) {
    return {
      page: 'home',
      destId: DEFAULT_DEST_ID,
      blogId: DEFAULT_BLOG_ID,
      policyTab: 'cancellation',
    };
  }
  if (['popular-routes', 'fleet', 'destinations', 'reviews', 'faq'].includes(clean)) {
    return {
      page: 'home',
      destId: DEFAULT_DEST_ID,
      blogId: DEFAULT_BLOG_ID,
      policyTab: 'cancellation',
      section: `#${clean}`,
    };
  }
  const parts = clean.split('/');
  if (parts[0] === 'destinations' && parts[1]) {
    const exists = DESTINATIONS_DATA.some((d) => d.id === parts[1]);
    return {
      page: exists ? 'destination-detail' : 'all-destinations',
      destId: exists ? parts[1] : DEFAULT_DEST_ID,
      blogId: DEFAULT_BLOG_ID,
      policyTab: 'cancellation',
    };
  }
  if (parts[0] === 'destinations') {
    return {
      page: 'all-destinations',
      destId: DEFAULT_DEST_ID,
      blogId: DEFAULT_BLOG_ID,
      policyTab: 'cancellation',
    };
  }
  if (parts[0] === 'guides' && parts[1]) {
    const exists = BLOGS_DATA.some((b) => b.id === parts[1]);
    return {
      page: exists ? 'blog-detail' : 'blogs',
      destId: DEFAULT_DEST_ID,
      blogId: exists ? parts[1] : DEFAULT_BLOG_ID,
      policyTab: 'cancellation',
    };
  }
  if (parts[0] === 'guides') {
    return {
      page: 'blogs',
      destId: DEFAULT_DEST_ID,
      blogId: DEFAULT_BLOG_ID,
      policyTab: 'cancellation',
    };
  }
  if (parts[0] === 'policies') {
    const tab = VALID_POLICY_TABS.includes(parts[1] as PolicyTab)
      ? (parts[1] as PolicyTab)
      : 'cancellation';
    return {
      page: 'policies',
      destId: DEFAULT_DEST_ID,
      blogId: DEFAULT_BLOG_ID,
      policyTab: tab,
    };
  }
  return {
    page: 'home',
    destId: DEFAULT_DEST_ID,
    blogId: DEFAULT_BLOG_ID,
    policyTab: 'cancellation',
  };
}

function buildHash(target: PageView, param?: string): string {
  switch (target) {
    case 'all-destinations':
      return '#/destinations';
    case 'destination-detail':
      return `#/destinations/${param || DEFAULT_DEST_ID}`;
    case 'blogs':
      return '#/guides';
    case 'blog-detail':
      return `#/guides/${param || DEFAULT_BLOG_ID}`;
    case 'policies':
      return `#/policies/${param || 'cancellation'}`;
    case 'home':
    default:
      return param && param.startsWith('#') ? param : '#';
  }
}

function AppContent() {
  const initial = parseHashRoute(window.location.hash);
  const [page, setPage] = useState<PageView>(initial.page);
  const [selectedDestId, setSelectedDestId] = useState(initial.destId);
  const [selectedBlogId, setSelectedBlogId] = useState(initial.blogId);
  const [policyTab, setPolicyTab] = useState<PolicyTab>(initial.policyTab);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedBookingData | null>(null);

  const scrollTimerRef = useRef<number | null>(null);

  const scrollToSection = (selector: string) => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      const el = document.querySelector(selector);
      el?.scrollIntoView({ behavior: 'smooth' });
      scrollTimerRef.current = null;
    }, 80);
  };

  useEffect(() => {
    if (initial.section) {
      scrollToSection(initial.section);
    }
    const onPopState = () => {
      const next = parseHashRoute(window.location.hash);
      setPage(next.page);
      setSelectedDestId(next.destId);
      setSelectedBlogId(next.blogId);
      setPolicyTab(next.policyTab);
      if (next.section) {
        scrollToSection(next.section);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const navigate = (target: PageView, param?: string) => {
    const nextHash = buildHash(target, param);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash === '#' ? window.location.pathname : nextHash);
    }

    if (target === 'home') {
      setPage('home');
      if (param && param.startsWith('#')) {
        scrollToSection(param);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target === 'destination-detail' && param) {
      setSelectedDestId(param);
    } else if (target === 'blog-detail' && param) {
      setSelectedBlogId(param);
    } else if (target === 'policies' && param) {
      setPolicyTab(param as PolicyTab);
    }

    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePolicyTabChange = (tab: PolicyTab) => {
    setPolicyTab(tab);
    window.history.replaceState(null, '', `#/policies/${tab}`);
  };

  const openBooking = (prefill: BookingPrefill = {}) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  };

  const handleCalculatorQuote = (payload: CalculatorBookingPayload) => {
    openBooking({
      from: payload.pickup,
      to: payload.destination,
      destinationLabel:
        payload.tripMode === 'hourly' ? undefined : payload.destination,
      vehicleClass: payload.vehicleClass,
      tripMode: payload.tripMode,
      category: payload.category,
      distanceKm: payload.distanceKm,
      hourlyHours: payload.hourlyHours,
      date: payload.date,
      time: payload.time,
      estimatedFare: payload.estimatedFare,
    });
  };

  const handleSelectRoute = (
    route: PopularRoute,
    vehicleClass: VehicleClass,
    computedFare: number
  ) => {
    openBooking({
      from: route.from,
      to: route.to,
      destinationLabel: route.destinationLabel,
      vehicleClass,
      tripMode: 'oneway',
      category: route.category,
      distanceKm: route.distanceKm,
      estimatedFare: computedFare,
    });
  };

  const handleBookHourly = (
    hours: number,
    freeKm: number,
    vehicleClass: VehicleClass,
    price: number
  ) => {
    openBooking({
      from: 'Coimbatore City',
      to: `${hours} Hours / ${freeKm} KM City Rental`,
      vehicleClass,
      tripMode: 'hourly',
      hourlyHours: hours,
      category: 'local',
      distanceKm: freeKm,
      estimatedFare: price,
    });
  };

  const handleSelectVehicle = (vehicle: FleetVehicle) => {
    openBooking({
      vehicleClass: vehicle.id === 'suv' ? 'suv' : 'sedan',
    });
  };

  const handleBookDestinationGuide = (dest: DestinationGuide, isSuv: boolean) => {
    openBooking({
      from: 'Coimbatore Airport (CJB)',
      to: dest.name,
      vehicleClass: isSuv ? 'suv' : 'sedan',
      category: dest.isHillStation ? 'hillstation' : 'outstation',
      distanceKm: parseInt(dest.distanceFromCbe, 10) || 88,
      estimatedFare: isSuv ? dest.fixedFareSUV : dest.fixedFareSedan,
    });
  };

  const handleConfirmBooking = (data: ConfirmedBookingData) => {
    setBookingOpen(false);
    setConfirmedBooking(data);
    setConfirmOpen(true);
  };

  const activeDest =
    DESTINATIONS_DATA.find((d) => d.id === selectedDestId) ||
    DESTINATIONS_DATA[0];
  const activeBlog =
    BLOGS_DATA.find((b) => b.id === selectedBlogId) || BLOGS_DATA[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f7fb] text-[#0b2540]">
      <Navbar
        currentPage={page}
        onNavigate={navigate}
        onOpenBooking={() => openBooking()}
      />

      <main className="flex-1">
        {page === 'home' && (
          <>
            <HeroCalculator
              onBookQuote={handleCalculatorQuote}
              onViewDestinations={() => navigate('all-destinations')}
            />
            <RoutesPricing
              onSelectRoute={handleSelectRoute}
              onBookHourly={handleBookHourly}
            />
            <FleetSection onSelectVehicle={handleSelectVehicle} />
            <DestinationsSection
              onViewAll={() => navigate('all-destinations')}
              onViewDetail={(id) => navigate('destination-detail', id)}
              onBookDestination={(name, km, isHill) =>
                openBooking({
                  from: 'Coimbatore Airport (CJB)',
                  to: name,
                  distanceKm: km,
                  category: isHill ? 'hillstation' : 'outstation',
                })
              }
            />
            <StandardsAndFaq
              onViewBlogs={() => navigate('blogs')}
              onViewBlogDetail={(id) => navigate('blog-detail', id)}
              onOpenBooking={() => openBooking()}
            />
          </>
        )}

        {page === 'all-destinations' && (
          <AllDestinationsPage
            onBack={() => navigate('home')}
            onSelectDestination={(id) => navigate('destination-detail', id)}
          />
        )}

        {page === 'destination-detail' && (
          <DestinationDetailPage
            destination={activeDest}
            onBack={() => navigate('all-destinations')}
            onBookTrip={handleBookDestinationGuide}
          />
        )}

        {page === 'blogs' && (
          <BlogsPage
            onBack={() => navigate('home')}
            onSelectPost={(id) => navigate('blog-detail', id)}
          />
        )}

        {page === 'blog-detail' && (
          <BlogDetailPage
            post={activeBlog}
            onBack={() => navigate('blogs')}
            onSelectDestination={(id) => navigate('destination-detail', id)}
          />
        )}

        {page === 'policies' && (
          <PoliciesPage
            activeTab={policyTab}
            onTabChange={handlePolicyTabChange}
            onBack={() => navigate('home')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingContactBar onOpenBooking={() => openBooking()} />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        prefill={bookingPrefill}
        onConfirm={handleConfirmBooking}
      />

      <ConfirmationModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        booking={confirmedBooking}
      />

      <DemoSettingsModal />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ConfigProvider>
        <AppContent />
      </ConfigProvider>
    </LanguageProvider>
  );
}
