import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  Mountain,
  ShieldCheck,
} from 'lucide-react';
import {
  HOURLY_PACKAGES,
  POPULAR_ROUTES,
  type PopularRoute,
} from '../data/taxiData';
import {
  calculateTripFare,
  formatINR,
  type VehicleClass,
} from '../utils/fareCalculator';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

interface RoutesPricingProps {
  onSelectRoute: (
    route: PopularRoute,
    vehicleClass: VehicleClass,
    computedFare: number
  ) => void;
  onBookHourly: (
    hours: number,
    freeKm: number,
    vehicleClass: VehicleClass,
    price: number
  ) => void;
}

type FilterTab = 'all' | 'hillstation' | 'outstation' | 'local' | 'hourly';

export const RoutesPricing: React.FC<RoutesPricingProps> = ({
  onSelectRoute,
  onBookHourly,
}) => {
  const { config, isCustomized } = useSiteConfig();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('sedan');
  const [showAll, setShowAll] = useState(false);

  const filteredRoutes = POPULAR_ROUTES.filter((r) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'local') {
      return r.category === 'local' || r.category === 'airport';
    }
    return r.category === activeTab;
  });

  const visibleRoutes = showAll ? filteredRoutes : filteredRoutes.slice(0, 6);

  const computeRouteFare = (route: PopularRoute) =>
    calculateTripFare({
      distanceKm: route.distanceKm,
      category: route.category,
      vehicle: vehicleClass,
      tripMode: 'oneway',
      rates: config.fareRates,
      exactSedanOneWayOverride: isCustomized
        ? undefined
        : route.exactSedanOverride,
    }).roundedTotal;

  const tabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: t.routes.allRoutes },
    { id: 'hillstation', label: t.routes.hillStations },
    { id: 'outstation', label: t.routes.outstation },
    { id: 'local', label: t.routes.localAirport },
    { id: 'hourly', label: t.routes.hourlyRentals },
  ];

  return (
    <section id="popular-routes" className="py-16 sm:py-22 bg-[#f0f7fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
              {t.routes.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0b2540]">
              {t.routes.heading}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {t.routes.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-xl bg-[#dcebf4] border border-sky-200/80 self-start lg:self-auto">
            <button
              onClick={() => setVehicleClass('sedan')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${vehicleClass === 'sedan'
                ? 'bg-[#0b3c5d] text-white shadow-sm'
                : 'text-[#0b3c5d] hover:bg-white/60'
                }`}
            >
              {t.routes.sedanTab}
            </button>
            <button
              onClick={() => setVehicleClass('suv')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${vehicleClass === 'suv'
                ? 'bg-[#0b3c5d] text-white shadow-sm'
                : 'text-[#0b3c5d] hover:bg-white/60'
                }`}
            >
              {t.routes.suvTab}
            </button>
          </div>
        </div>

        <div className="ocean-card rounded-[24px] overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-sky-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#f8fbfe]">
            <div className="flex flex-wrap gap-1.5">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${activeTab === tab.id
                    ? 'bg-[#0b3c5d] text-white shadow-sm'
                    : 'bg-white text-[#0b3c5d] border border-sky-200 hover:bg-sky-50'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                ₹{config.fareRates.sedanRatePerKm}/km {t.routes.formulaNote}
              </span>
            </div>
          </div>

          {/* Transparent Charge & Inclusion Strip (complete fare disclosure) */}
          <div className="px-4 sm:px-6 py-3 bg-[#f0f9ff] border-b border-sky-200/70 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-[#0b3c5d]">
            <span className="font-extrabold uppercase tracking-wider text-[#0369a1]">
              Fare Rules:
            </span>
            <span>
              <strong>Local / Out-of-City Base:</strong> ₹{config.fareRates.localBaseFare}
            </span>
            <span>
              <strong>Outstation Base:</strong> ₹{config.fareRates.outstationBaseFare}
            </span>
            <span>
              <strong>Hill / Ghat Charge:</strong> ₹{config.fareRates.hillStationCharge} (incl. on hill routes)
            </span>
            <span>
              <strong>Rounding:</strong> Up to nearest ₹{config.fareRates.roundUpTo}
            </span>
            <span>
              <strong>Tolls &amp; State Permits:</strong> Kerala / Karnataka confirmed before dispatch
            </span>
            <span>
              <strong>Late Cancel:</strong> ₹300 after driver dispatch (free 3+ hrs prior)
            </span>
          </div>

          {activeTab === 'hourly' ? (
            <div className="p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOURLY_PACKAGES.map((pkg) => {
                const computed = calculateTripFare({
                  distanceKm: pkg.freeKm,
                  category: 'local',
                  vehicle: vehicleClass,
                  tripMode: 'hourly',
                  rates: config.fareRates,
                  hourlyHours: pkg.hours,
                }).roundedTotal;
                return (
                  <div
                    key={pkg.id}
                    className={`relative rounded-2xl p-6 border transition-all flex flex-col justify-between ${pkg.popular
                      ? 'border-[#0284c7] bg-[#f0f9ff] shadow-md shadow-sky-600/10'
                      : 'border-sky-200/80 bg-white hover:border-[#0284c7]'
                      }`}
                  >
                    {pkg.popular && (
                      <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-[#0284c7] text-white text-[10px] font-extrabold uppercase tracking-wider">
                        Most Booked
                      </span>
                    )}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b2540]">
                          <Clock className="w-4 h-4 text-[#0284c7]" />
                          {pkg.hours} Hours
                        </span>
                        <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-[#0369a1]">
                          {pkg.hours * config.fareRates.hourlyFreeKmPerHour} KM
                        </span>
                      </div>
                      <div className="text-3xl font-extrabold font-mono text-[#0b3c5d] tabular-nums mb-2">
                        {formatINR(computed)}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mb-5">
                        {pkg.recommendedFor}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        onBookHourly(
                          pkg.hours,
                          pkg.hours * config.fareRates.hourlyFreeKmPerHour,
                          vehicleClass,
                          computed
                        )
                      }
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0b3c5d] hover:bg-[#0284c7] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      {t.routes.bookPackage}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              {/* Mobile & Tablet cards (prevents any table column from cutting off) */}
              <div className="divide-y divide-sky-100 lg:hidden">
                {visibleRoutes.map((route) => {
                  const fare = computeRouteFare(route);
                  return (
                    <div key={route.id} className="p-4 sm:p-5 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm sm:text-base font-bold text-[#0b2540] leading-snug">
                            {route.from}{' '}
                            <span className="text-[#0284c7]">→ {route.to}</span>
                          </div>
                          <div className="text-xs text-slate-600 font-mono mt-1">
                            {route.distanceKm} KM · {route.duration}
                          </div>
                        </div>
                        {route.category === 'hillstation' && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-sky-100 text-[#0369a1] shrink-0">
                            <Mountain className="w-3 h-3" />
                            Hill
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="min-w-0">
                          <div className="text-xl font-extrabold font-mono text-[#0b3c5d] tabular-nums">
                            {formatINR(fare)}
                          </div>
                          <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                            {route.fareType}
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            onSelectRoute(route, vehicleClass, fare)
                          }
                          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0b3c5d] hover:bg-[#0284c7] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
                        >
                          <span>{t.routes.book}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop table: Action placed before Inclusions; zero column clipping */}
              <div className="hidden lg:block">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-sky-100 text-[11px] font-extrabold uppercase tracking-wider text-[#0369a1] bg-white">
                      <th className="py-4 px-5">{t.routes.colRoute}</th>
                      <th className="py-4 px-4 whitespace-nowrap">{t.routes.colDistance}</th>
                      <th className="py-4 px-4 whitespace-nowrap">
                        {t.routes.colFare} ({vehicleClass === 'sedan' ? t.hero.sedan : t.hero.suv})
                      </th>
                      <th className="py-4 px-4 whitespace-nowrap text-center">{t.routes.colAction}</th>
                      <th className="py-4 px-5">{t.routes.colInclusions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sky-100/80 text-sm">
                    {visibleRoutes.map((route) => {
                      const fare = computeRouteFare(route);
                      return (
                        <tr
                          key={route.id}
                          className="hover:bg-[#f0f9ff] transition-colors group"
                        >
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200/70 text-[#0284c7] flex items-center justify-center shrink-0">
                                <MapPin className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="font-bold text-[#0b2540]">
                                  {route.from}{' '}
                                  <span className="text-[#0284c7] font-bold mx-1">
                                    →
                                  </span>{' '}
                                  <span className="text-[#0284c7]">
                                    {route.to}
                                  </span>
                                </div>
                                {route.category === 'hillstation' && (
                                  <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-[#0369a1]">
                                    <Mountain className="w-3 h-3" />
                                    {t.routes.hillBadge}
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-mono text-xs text-slate-600 whitespace-nowrap">
                            <span className="font-bold text-[#0b2540]">
                              {route.distanceKm} KM
                            </span>{' '}
                            · {route.duration}
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            <span className="font-mono text-lg font-extrabold text-[#0b3c5d] tabular-nums">
                              {formatINR(fare)}
                            </span>
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap text-center">
                            <button
                              onClick={() =>
                                onSelectRoute(route, vehicleClass, fare)
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b3c5d] hover:bg-[#0284c7] text-white text-xs font-bold uppercase tracking-wider transition-all"
                            >
                              <span>{t.routes.book}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                          <td className="py-4 px-5">
                            <span className="inline-block px-2.5 py-1 rounded-lg bg-[#f0f7fb] border border-sky-200/60 text-slate-700 text-xs font-medium leading-snug">
                              {route.fareType}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredRoutes.length > 6 && (
                <div className="p-5 border-t border-sky-100 flex justify-center bg-[#f8fbfe]">
                  <button
                    onClick={() => setShowAll((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-sky-200 hover:border-[#0284c7] text-[#0b3c5d] text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                  >
                    <span>
                      {showAll
                        ? t.routes.showFewer
                        : `${t.routes.viewAll} ${filteredRoutes.length} ${t.routes.routesAndFares}`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
