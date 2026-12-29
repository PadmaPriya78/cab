import React, { useState } from 'react';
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

function AppContent() {
  const [page, setPage] = useState<PageView>('home');
  const [selectedDestId, setSelectedDestId] = useState('ooty');
  const [selectedBlogId, setSelectedBlogId] = useState(BLOGS_DATA[0].id);
  const [policyTab, setPolicyTab] = useState<PolicyTab>('cancellation');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedBookingData | null>(null);

  const navigate = (target: PageView, param?: string) => {
    if (target === 'home') {
      setPage('home');
      if (param && param.startsWith('#')) {
        setTimeout(() => {
          const el = document.querySelector(param);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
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

  const openBooking = (prefill: BookingPrefill = {}) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  };

  const handleCalculatorQuote = (payload: CalculatorBookingPayload) => {
    setConfirmedBooking({
      from: payload.pickup,
      to: payload.destination,
      tripTypeLabel:
        payload.tripMode === 'oneway'
          ? 'One Way'
          : payload.tripMode === 'roundtrip'
            ? 'Round Trip'
            : `Hourly Rental (${payload.hourlyHours || 4} Hrs)`,
      vehicle: payload.vehicle,
      date: payload.date,
      time: payload.time,
      name: 'Valued Traveller',
      phone: '',
      email: '',
      estimatedFare: payload.estimatedFare,
      distanceKm:
        payload.tripMode === 'roundtrip'
          ? payload.distanceKm * 2
          : payload.distanceKm,
    });
    setConfirmOpen(true);
  };

  const handleSelectRoute = (
    route: PopularRoute,
    vehicleClass: VehicleClass,
    computedFare: number
  ) => {
    openBooking({
      from: route.from,
      to: route.to,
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
            onTabChange={setPolicyTab}
            onBack={() => navigate('home')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingContactBar
        currentPage={page}
        onOpenBooking={() => openBooking()}
      />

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
