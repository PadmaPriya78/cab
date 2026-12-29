import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Car,
  ChevronDown,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DESTINATION_OPTIONS,
  HOURLY_PACKAGES,
  PICKUP_LOCATIONS,
} from '../data/taxiData';
import {
  calculateTripFare,
  formatINR,
  type TripCategory,
  type TripMode,
  type VehicleClass,
} from '../utils/fareCalculator';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

export interface CalculatorBookingPayload {
  pickup: string;
  destination: string;
  date: string;
  time: string;
  vehicle: string;
  vehicleClass: VehicleClass;
  tripMode: TripMode;
  category: TripCategory;
  distanceKm: number;
  hourlyHours?: number;
  estimatedFare: number;
}

interface HeroCalculatorProps {
  onBookQuote: (payload: CalculatorBookingPayload) => void;
  onViewDestinations: () => void;
}

const DEFAULT_DATE = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

export const HeroCalculator: React.FC<HeroCalculatorProps> = ({
  onBookQuote,
  onViewDestinations,
}) => {
  const { config, phoneDisplay, telHref, whatsAppHref, mailtoHref } =
    useSiteConfig();
  const { t } = useLanguage();

  const [tripMode, setTripMode] = useState<TripMode>('oneway');
  const [pickup, setPickup] = useState(PICKUP_LOCATIONS[0]);
  const [customPickup, setCustomPickup] = useState('');
  const [destinationLabel, setDestinationLabel] = useState(
    DESTINATION_OPTIONS[0].label
  );
  const [customDestination, setCustomDestination] = useState('');
  const [customKm, setCustomKm] = useState(85);
  const [customCategory, setCustomCategory] =
    useState<TripCategory>('outstation');
  const [hourlyHours, setHourlyHours] = useState(4);
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('sedan');
  const [date, setDate] = useState(DEFAULT_DATE);
  const [time, setTime] = useState('08:00');
  const [showBreakdown, setShowBreakdown] = useState(false);

  const selectedDest = useMemo(
    () =>
      DESTINATION_OPTIONS.find((d) => d.label === destinationLabel) ||
      DESTINATION_OPTIONS[0],
    [destinationLabel]
  );

  const isCustomDest = destinationLabel === 'Custom Destination';
  const isCustomPickup = pickup === 'Custom Location in Coimbatore';

  const activeCategory: TripCategory = isCustomDest
    ? customCategory
    : selectedDest.category;
  const activeDistanceKm = isCustomDest ? customKm : selectedDest.distanceKm;

  const sedanFare = useMemo(
    () =>
      calculateTripFare({
        distanceKm: activeDistanceKm,
        category: activeCategory,
        vehicle: 'sedan',
        tripMode,
        rates: config.fareRates,
        exactSedanOneWayOverride: isCustomDest
          ? undefined
          : selectedDest.exactSedan,
        exactSuvOneWayOverride: isCustomDest ? undefined : selectedDest.exactSuv,
        hourlyHours,
      }),
    [
      activeDistanceKm,
      activeCategory,
      tripMode,
      config.fareRates,
      isCustomDest,
      selectedDest,
      hourlyHours,
    ]
  );

  const suvFare = useMemo(
    () =>
      calculateTripFare({
        distanceKm: activeDistanceKm,
        category: activeCategory,
        vehicle: 'suv',
        tripMode,
        rates: config.fareRates,
        exactSedanOneWayOverride: isCustomDest
          ? undefined
          : selectedDest.exactSedan,
        exactSuvOneWayOverride: isCustomDest ? undefined : selectedDest.exactSuv,
        hourlyHours,
      }),
    [
      activeDistanceKm,
      activeCategory,
      tripMode,
      config.fareRates,
      isCustomDest,
      selectedDest,
      hourlyHours,
    ]
  );

  const activeFare = vehicleClass === 'sedan' ? sedanFare : suvFare;
  const finalPickup = isCustomPickup
    ? customPickup.trim() || 'Coimbatore City'
    : pickup;
  const finalDestination =
    tripMode === 'hourly'
      ? `${hourlyHours} Hours / ${hourlyHours * config.fareRates.hourlyFreeKmPerHour
      } KM City Rental`
      : isCustomDest
        ? customDestination.trim() || `Custom Destination (${customKm} km)`
        : selectedDest.label;

  const vehicleName =
    vehicleClass === 'sedan'
      ? 'Executive Sedan (Swift Dzire / Etios)'
      : 'Prime SUV (Ertiga / 6-7 Seater)';

  const summaryText = `Hello ${config.brandName} ${config.brandHighlight}! I would like to book a ride:\n\n• Trip Type: ${tripMode === 'oneway'
    ? 'One Way'
    : tripMode === 'roundtrip'
      ? 'Round Trip'
      : `Hourly Rental (${hourlyHours} Hrs)`
    }\n• Pickup: ${finalPickup}\n• Destination: ${finalDestination}\n• Vehicle: ${vehicleName}\n• Distance: ${activeFare.effectiveKm} KM\n• Estimated Fixed Fare: ${formatINR(
      activeFare.roundedTotal
    )}\n• Date & Time: ${date} at ${time}\n\nPlease confirm availability.`;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    onBookQuote({
      pickup: finalPickup,
      destination: finalDestination,
      date,
      time,
      vehicle: vehicleName,
      vehicleClass,
      tripMode,
      category: activeCategory,
      distanceKm: activeDistanceKm,
      hourlyHours: tripMode === 'hourly' ? hourlyHours : undefined,
      estimatedFare: activeFare.roundedTotal,
    });
  };

  return (
    <section className="relative lg:min-h-[100svh] flex items-center pt-[80px] lg:pt-[96px] lg:pb-10 overflow-hidden bg-gradient-to-br from-[#06263d] via-[#0b3c5d] to-[#0c4a6e] border-b-4 border-[#0284c7]">
      {/* Subtle hero background photo deeply masked so ZERO text ever fades */}
      <img
        src="/images/hero-ghats.jpg"
        alt="White sedan driving along a scenic Western Ghats road"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-20 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#06263d]/95 via-[#0b3c5d]/88 to-[#06263d]/86 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-10 items-center">
          {/* Left column: Full-screen welcome hero on mobile/tablet; left side on desktop */}
          <div className="lg:col-span-6 min-h-[calc(100svh-80px)] lg:min-h-0 flex flex-col justify-between lg:justify-start py-7 sm:py-10 lg:py-0 text-white">
            <div className="my-auto lg:my-0 flex flex-col items-start space-y-6 sm:space-y-7 lg:space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#06263d] border border-sky-300/50 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#7dd3fc]" />
                <span className="text-xs sm:text-sm lg:text-xs font-bold tracking-wide text-white">
                  {config.brandName} {config.brandHighlight} · {config.cityLabel}
                </span>
              </div>

              <h1 className="text-[38px] sm:text-5xl xl:text-[52px] font-extrabold font-display tracking-tight leading-[1.1] text-white">
                {t.hero.headlinePart1}{' '}
                <span className="text-[#7dd3fc]">{t.hero.headlineHighlight}</span>
              </h1>

              <p className="text-[15px] sm:text-lg lg:text-base text-[#e0f2fe] max-w-xl leading-relaxed font-medium">
                {t.hero.subtitle}
              </p>

              {/* Primary direct Call / WhatsApp / Gmail actions */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full pt-1">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 lg:py-3 rounded-xl bg-white hover:bg-sky-50 text-[#06263d] font-extrabold text-sm shadow-lg shadow-[#041827]/40 transition-all active:scale-[0.98] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0284c7]" />
                  <span>
                    {t.hero.callBtn} {phoneDisplay}
                  </span>
                </a>

                <a
                  href={whatsAppHref(summaryText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 lg:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-md shadow-[#041827]/30 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.hero.whatsapp}</span>
                </a>

                <a
                  href={mailtoHref(
                    `Cab Booking Inquiry: ${finalPickup} to ${finalDestination}`,
                    summaryText
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 lg:py-3 rounded-xl bg-[#0369a1] hover:bg-[#0284c7] text-white font-bold text-sm border border-sky-300/60 shadow-md shadow-[#041827]/30 transition-all"
                >
                  <Mail className="w-4 h-4 text-white" />
                  <span>{t.hero.emailUs}</span>
                </a>
              </div>

              {/* Solid high-contrast stats cards */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 w-full max-w-lg pt-1">
                <div className="rounded-xl bg-[#06263d] border border-sky-300/45 p-3.5 lg:p-3 shadow-md">
                  <div className="text-lg sm:text-2xl font-extrabold font-mono text-white tabular-nums">
                    ₹{config.fareRates.sedanRatePerKm}
                    <span className="text-xs font-sans font-semibold text-[#7dd3fc]">
                      /km
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-[#e0f2fe] mt-0.5">
                    {t.hero.statSedanLabel}
                  </div>
                </div>
                <div className="rounded-xl bg-[#06263d] border border-sky-300/45 p-3.5 lg:p-3 shadow-md">
                  <div className="text-lg sm:text-2xl font-extrabold font-mono text-[#7dd3fc]">
                    {t.hero.statPickupValue}
                  </div>
                  <div className="text-[11px] font-semibold text-[#e0f2fe] mt-0.5">
                    {t.hero.statPickupLabel}
                  </div>
                </div>
                <div className="rounded-xl bg-[#06263d] border border-sky-300/45 p-3.5 lg:p-3 shadow-md">
                  <div className="text-lg sm:text-2xl font-extrabold font-mono text-white">
                    24×7
                  </div>
                  <div className="text-[11px] font-semibold text-[#e0f2fe] mt-0.5">
                    {t.hero.statDeskLabel}
                  </div>
                </div>
              </div>

              <button
                onClick={onViewDestinations}
                className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] lg:text-sm font-bold text-white hover:text-[#7dd3fc] underline underline-offset-4 decoration-[#7dd3fc] transition-colors"
              >
                <span>{t.hero.exploreLink}</span>
                <ArrowRight className="w-4 h-4 text-[#7dd3fc]" />
              </button>
            </div>

            {/* Mobile/tablet-only bottom CTA button leading cleanly to the full Fare Calculator screen */}
            <div className="pt-6 lg:hidden w-full">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('instant-calculator')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3.5 px-5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-sm border border-sky-300/50 shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                <span>{t.hero.calcTitle}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right column: Full dedicated section on mobile/tablet; right side of hero on desktop */}
          <div
            id="instant-calculator"
            className="lg:col-span-6 scroll-mt-20 min-h-[calc(100svh-80px)] lg:min-h-0 flex flex-col justify-center py-8 lg:py-0"
          >
            <form
              onSubmit={handleBook}
              className="bg-white rounded-[22px] shadow-[0_24px_60px_-16px_rgba(4,24,39,0.5)] border border-sky-200 overflow-hidden"
            >
              <div className="px-5 pt-4 pb-3 bg-[#f0f7fb] border-b border-sky-200/80">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold font-display text-[#06263d]">
                      {t.hero.calcTitle}
                    </h2>
                    <p className="text-[11px] font-medium text-slate-600">
                      {t.hero.calcSubtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t.hero.fixedBadge}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#dcebf4]">
                  {(
                    [
                      { id: 'oneway', label: t.hero.oneWay },
                      { id: 'roundtrip', label: t.hero.roundTrip },
                      { id: 'hourly', label: t.hero.hourly },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTripMode(tab.id)}
                      className={`py-1.5 px-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${tripMode === tab.id
                        ? 'bg-[#06263d] text-white shadow-sm'
                        : 'text-[#06263d] hover:bg-white/60'
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-3">
                {/* Pickup & Drop-off */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#06263d] mb-1">
                      {t.hero.pickup}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-emerald-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        className="w-full pl-9 pr-8 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-xs sm:text-sm font-semibold text-[#06263d] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30 focus:border-[#0284c7] appearance-none"
                      >
                        {PICKUP_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#0b3c5d] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {tripMode !== 'hourly' ? (
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#06263d] mb-1">
                        {t.hero.dropoff}
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-[#0284c7] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={destinationLabel}
                          onChange={(e) => setDestinationLabel(e.target.value)}
                          className="w-full pl-9 pr-8 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-xs sm:text-sm font-semibold text-[#06263d] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30 focus:border-[#0284c7] appearance-none"
                        >
                          {DESTINATION_OPTIONS.map((dest) => (
                            <option key={dest.label} value={dest.label}>
                              {dest.label} ({dest.distanceKm} km)
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#0b3c5d] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#06263d] mb-1">
                        {t.hero.hourlyPkg}
                      </label>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-[#0284c7] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={hourlyHours}
                          onChange={(e) =>
                            setHourlyHours(Number(e.target.value))
                          }
                          className="w-full pl-9 pr-8 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-xs sm:text-sm font-semibold text-[#06263d] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30 focus:border-[#0284c7] appearance-none"
                        >
                          {HOURLY_PACKAGES.map((pkg) => (
                            <option key={pkg.id} value={pkg.hours}>
                              {pkg.hours} hrs · {pkg.freeKm} km
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#0b3c5d] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  )}
                </div>

                {isCustomPickup && (
                  <input
                    type="text"
                    placeholder="Enter pickup area or landmark in Coimbatore..."
                    value={customPickup}
                    onChange={(e) => setCustomPickup(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-sky-200 bg-white text-xs sm:text-sm text-[#06263d] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                  />
                )}

                {tripMode !== 'hourly' && isCustomDest && (
                  <div className="p-3 rounded-xl bg-[#f0f9ff] border border-sky-200 space-y-2.5">
                    <input
                      type="text"
                      placeholder="Enter destination city or place name..."
                      value={customDestination}
                      onChange={(e) => setCustomDestination(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-sky-200 bg-white text-xs sm:text-sm text-[#06263d] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs font-bold text-[#06263d] mb-1">
                          <span>One-Way Distance</span>
                          <span className="font-mono">{customKm} KM</span>
                        </div>
                        <input
                          type="range"
                          min={5}
                          max={450}
                          step={5}
                          value={customKm}
                          onChange={(e) => setCustomKm(Number(e.target.value))}
                          className="w-full accent-[#0284c7]"
                        />
                      </div>
                      <select
                        value={customCategory}
                        onChange={(e) =>
                          setCustomCategory(e.target.value as TripCategory)
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-sky-200 bg-white text-xs font-bold text-[#06263d] focus:outline-none"
                      >
                        <option value="local">Local / City</option>
                        <option value="airport">Airport Transfer</option>
                        <option value="outstation">Outstation Highway</option>
                        <option value="hillstation">
                          Hill Station (+₹{config.fareRates.hillStationCharge})
                        </option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Vehicle Selector */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setVehicleClass('sedan')}
                    className={`p-2.5 rounded-xl border-2 text-left transition-all ${vehicleClass === 'sedan'
                      ? 'border-[#0284c7] bg-[#f0f9ff] shadow-sm'
                      : 'border-sky-200/80 bg-white hover:border-sky-300'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#06263d]">
                        <Car className="w-3.5 h-3.5 text-[#0284c7]" />
                        {t.hero.sedan}
                      </span>
                      <span className="font-mono text-sm font-extrabold text-[#06263d] tabular-nums">
                        {formatINR(sedanFare.roundedTotal)}
                      </span>
                    </div>
                    <div className="text-[11px] font-medium text-slate-600 mt-0.5 flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#0369a1]" />
                      <span>{t.hero.sedanMeta}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVehicleClass('suv')}
                    className={`p-2.5 rounded-xl border-2 text-left transition-all ${vehicleClass === 'suv'
                      ? 'border-[#0284c7] bg-[#f0f9ff] shadow-sm'
                      : 'border-sky-200/80 bg-white hover:border-sky-300'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#06263d]">
                        <Car className="w-3.5 h-3.5 text-[#0284c7]" />
                        {t.hero.suv}
                      </span>
                      <span className="font-mono text-sm font-extrabold text-[#06263d] tabular-nums">
                        {formatINR(suvFare.roundedTotal)}
                      </span>
                    </div>
                    <div className="text-[11px] font-medium text-slate-600 mt-0.5 flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#0369a1]" />
                      <span>{t.hero.suvMeta}</span>
                    </div>
                  </button>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#06263d] mb-1">
                      {t.hero.pickupDate}
                    </label>
                    <div className="relative">
                      <Calendar className="w-3.5 h-3.5 text-[#0369a1] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs font-bold text-[#06263d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#06263d] mb-1">
                      {t.hero.pickupTime}
                    </label>
                    <div className="relative">
                      <Clock className="w-3.5 h-3.5 text-[#0369a1] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs font-bold text-[#06263d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                      />
                    </div>
                  </div>
                </div>

                {/* Live Fare Result Panel */}
                <div className="rounded-xl bg-[#06263d] text-white p-3.5 space-y-2 border border-sky-700/60">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#7dd3fc] uppercase tracking-wider">
                        <span>
                          {tripMode === 'hourly'
                            ? `${hourlyHours} ${t.hero.rentalPkg}`
                            : tripMode === 'roundtrip'
                              ? t.hero.estRoundTrip
                              : t.hero.fixedUpfront}
                        </span>
                        {activeCategory === 'hillstation' &&
                          tripMode !== 'hourly' && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#0284c7]/40 text-white text-[10px] font-bold normal-case tracking-normal">
                              <Mountain className="w-3 h-3" />
                              Ghat &amp; Out-of-City Incl.
                            </span>
                          )}
                        {activeCategory !== 'hillstation' &&
                          tripMode !== 'hourly' &&
                          selectedDest.label.includes('Isha') && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#0284c7]/40 text-white text-[10px] font-bold normal-case tracking-normal">
                              Out-of-City Charge Incl.
                            </span>
                          )}
                        {activeCategory === 'outstation' &&
                          tripMode !== 'hourly' && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#0284c7]/40 text-white text-[10px] font-bold normal-case tracking-normal">
                              Out-of-City Base Incl.
                            </span>
                          )}
                      </div>
                      <div className="text-xs font-semibold text-[#e0f2fe] mt-0.5 font-mono">
                        {activeFare.effectiveKm} KM
                        {tripMode !== 'hourly' && !isCustomDest
                          ? ` · ${selectedDest.duration}`
                          : ''}
                        {tripMode === 'roundtrip' ? ' (up & down)' : ''}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-extrabold font-mono text-white tabular-nums leading-none">
                        {formatINR(activeFare.roundedTotal)}
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowBreakdown((s) => !s)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7dd3fc] hover:text-white mt-1 transition-colors"
                      >
                        <Info className="w-3 h-3" />
                        <span>
                          {showBreakdown ? t.hero.hideBreakdown : t.hero.viewBreakdown}
                        </span>
                      </button>
                    </div>
                  </div>

                  {showBreakdown && (
                    <div className="pt-2 border-t border-white/15 text-[11px] font-mono text-[#e0f2fe] space-y-1">
                      {tripMode === 'hourly' ? (
                        <>
                          <div className="flex justify-between">
                            <span>
                              {hourlyHours} hrs × ₹
                              {config.fareRates.hourlyRatePerHour}/hr (
                              {activeFare.hourlyFreeKm} km free)
                            </span>
                            <span>{formatINR(activeFare.distanceCost)}</span>
                          </div>
                          {vehicleClass === 'suv' && (
                            <div className="flex justify-between text-[#7dd3fc]">
                              <span>
                                SUV multiplier (×{config.fareRates.suvMultiplier})
                              </span>
                              <span>{formatINR(activeFare.roundedTotal)}</span>
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          <div className="flex justify-between">
                            <span>
                              Distance ({activeFare.effectiveKm} km × ₹
                              {activeFare.ratePerKm}/km)
                            </span>
                            <span>{formatINR(activeFare.distanceCost)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>
                              {activeCategory === 'local' ||
                              activeCategory === 'airport'
                                ? t.hero.localBase
                                : t.hero.outstationBase}
                            </span>
                            <span>{formatINR(activeFare.baseFare)}</span>
                          </div>
                          {activeFare.hillCharge > 0 && (
                            <div className="flex justify-between">
                              <span>{t.hero.hillCharge}</span>
                              <span>{formatINR(activeFare.hillCharge)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-[#7dd3fc] pt-1 border-t border-white/15">
                            <span>
                              Subtotal → Rounded up to ₹
                              {config.fareRates.roundUpTo}
                            </span>
                            <span className="text-white font-bold">
                              {formatINR(activeFare.rawSubtotal)} →{' '}
                              {formatINR(activeFare.roundedTotal)}
                            </span>
                          </div>
                          <div className="pt-1 text-[10px] font-sans text-sky-100/90 leading-snug">
                            Note: Highway tolls &amp; interstate permits (Kerala / Karnataka) are settled directly or confirmed before dispatch. Zero surge pricing · Free waiting for delayed CJB flights · ₹300 late cancellation fee only if cancelled after driver dispatch.
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="submit"
                    className="sm:col-span-2 py-3 px-4 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-sm shadow-md shadow-sky-600/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                  >
                    <span>
                      {t.hero.bookNow} · {formatINR(activeFare.roundedTotal)}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={telHref}
                    className="py-3 px-4 rounded-xl bg-[#f0f9ff] hover:bg-[#e0f2fe] border border-sky-300 text-[#06263d] font-extrabold text-sm flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#0284c7]" />
                    <span>{t.hero.callBtn}</span>
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
