import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Coffee,
  Hotel,
  MapPin,
  Mountain,
  Navigation,
  Phone,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import {
  DESTINATIONS_DATA,
  type DestinationGuide,
} from '../data/destinationsData';
import { FEATURED_DESTINATION_IMAGES } from '../data/taxiData';
import { formatINR } from '../utils/fareCalculator';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

interface AllDestinationsPageProps {
  onBack: () => void;
  onSelectDestination: (id: string) => void;
}

export const AllDestinationsPage: React.FC<AllDestinationsPageProps> = ({
  onBack,
  onSelectDestination,
}) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All 10 Guides' },
    { id: 'hillstation', label: 'Hill Stations' },
    { id: 'spiritual', label: 'Pilgrimage' },
    { id: 'wildlife', label: 'Wildlife' },
    { id: 'heritage', label: 'Heritage' },
  ];

  const list =
    filter === 'all'
      ? DESTINATIONS_DATA
      : DESTINATIONS_DATA.filter((d) => d.category === filter);

  return (
    <div className="pt-20 sm:pt-28 pb-20 bg-[#f0f7fb] min-h-screen">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0369a1] hover:text-[#0b3c5d] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.common.backHome}
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
              Trip Planning Library
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0b2540] mt-1">
              10 Day-Trip Plans &amp; Flat Cab Fares
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-2xl">
              Suggested timings, scenic pull-overs, reliable stays, clean food
              halts, and exact Sedan &amp; SUV prices from Coimbatore.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter === cat.id
                    ? 'bg-[#0b3c5d] text-white shadow-sm'
                    : 'bg-white border border-sky-200 text-[#0b3c5d] hover:bg-sky-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((dest) => (
            <button
              key={dest.id}
              onClick={() => onSelectDestination(dest.id)}
              className="group text-left ocean-card rounded-[24px] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={
                      FEATURED_DESTINATION_IMAGES[dest.id] ||
                      '/images/dest-ooty.jpg'
                    }
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082f49]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white text-xs font-semibold">
                    <span className="px-2.5 py-1 rounded-full bg-[#082f49]/65 backdrop-blur-md">
                      {dest.distanceFromCbe}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#082f49]/65 backdrop-blur-md">
                      {dest.driveTime}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="text-xl font-extrabold font-display text-[#0b2540] group-hover:text-[#0284c7] transition-colors">
                    {dest.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#0369a1] mt-0.5 mb-2">
                    {dest.tagline}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {dest.aboutCity}
                  </p>
                </div>
              </div>
              <div className="px-5 py-4 border-t border-sky-100 flex items-center justify-between bg-[#f8fbfe]">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">
                    Sedan / SUV Fixed
                  </span>
                  <span className="text-sm font-extrabold font-mono text-[#0b3c5d]">
                    {formatINR(dest.fixedFareSedan)}{' '}
                    <span className="text-slate-400 font-normal">/</span>{' '}
                    <span className="text-[#0284c7]">
                      {formatINR(dest.fixedFareSUV)}
                    </span>
                  </span>
                </div>
                <span className="text-xs font-bold text-[#0369a1]">
                  Open Guide →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

interface DestinationDetailPageProps {
  destination: DestinationGuide;
  onBack: () => void;
  onBookTrip: (dest: DestinationGuide, isSuv: boolean) => void;
}

export const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({
  destination: dest,
  onBack,
  onBookTrip,
}) => {
  const { phoneDisplay, telHref } = useSiteConfig();
  const { t } = useLanguage();
  const imgSrc =
    FEATURED_DESTINATION_IMAGES[dest.id] || '/images/dest-ooty.jpg';

  return (
    <div className="pt-20 sm:pt-28 pb-20 bg-[#f0f7fb] min-h-screen">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0369a1] hover:text-[#0b3c5d]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.common.backDestinations}
        </button>

        <div className="relative rounded-[24px] overflow-hidden shadow-lg ocean-header text-white">
          <img
            src={imgSrc}
            alt={dest.name}
            className="w-full h-64 sm:h-96 object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082f49]/95 via-[#082f49]/40 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-10 space-y-2 sm:space-y-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold">
              <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-[#0284c7] text-white">
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                {dest.distanceFromCbe} from Coimbatore
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-white/15 backdrop-blur-md">
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                {dest.driveTime}
              </span>
              {dest.isHillStation && (
                <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-600/90">
                  <Mountain className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  Hill Route · Ghat Fee Included
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-5xl font-extrabold font-display leading-tight">
              {dest.name}
            </h1>
            <p className="text-sm sm:text-base text-sky-200 font-medium">
              {dest.tagline}
            </p>
          </div>
        </div>

        <div className="ocean-card rounded-[24px] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Executive Sedan
              </div>
              <div className="text-2xl font-extrabold font-mono text-[#0b3c5d]">
                {formatINR(dest.fixedFareSedan)}
              </div>
            </div>
            <div className="h-10 w-px bg-sky-200 hidden sm:block" />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Prime SUV (6–7 Seat)
              </div>
              <div className="text-2xl font-extrabold font-mono text-[#0284c7]">
                {formatINR(dest.fixedFareSUV)}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onBookTrip(dest, false)}
              className="px-4 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-xs uppercase tracking-wider"
            >
              Book Sedan
            </button>
            <button
              onClick={() => onBookTrip(dest, true)}
              className="px-4 py-2.5 rounded-xl bg-[#0b3c5d] hover:bg-[#082f49] text-white font-bold text-xs uppercase tracking-wider"
            >
              Book SUV
            </button>
            <a
              href={telHref}
              className="px-4 py-2.5 rounded-xl border border-sky-200 bg-[#f0f9ff] hover:bg-[#e0f2fe] text-[#0b3c5d] font-bold text-xs inline-flex items-center gap-1.5 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#0284c7]" />
              {phoneDisplay}
            </a>
          </div>
        </div>

        <div className="ocean-card rounded-[24px] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold font-display text-[#0b2540]">
            About {dest.name}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {dest.aboutCity}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {dest.highlights.map((h) => (
              <span
                key={h}
                className="px-3 py-1.5 rounded-full bg-[#f0f9ff] border border-sky-200 text-[#0369a1] text-xs font-semibold"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        <div className="ocean-card rounded-[24px] p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-extrabold font-display text-[#0b2540] flex items-center gap-2">
            <Navigation className="w-5 h-5 text-[#0284c7]" />
            Suggested Day Schedule
          </h2>
          <div className="space-y-4">
            {dest.itinerary.map((stop, idx) => (
              <div
                key={idx}
                className="flex gap-4 pb-4 border-b border-sky-100 last:border-0 last:pb-0"
              >
                <span className="shrink-0 w-20 text-xs font-mono font-bold text-[#0284c7] pt-0.5">
                  {stop.time}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0b2540]">
                    {stop.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {stop.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="ocean-card rounded-[24px] p-6 space-y-4">
            <h3 className="text-lg font-extrabold font-display text-[#0b2540] flex items-center gap-2">
              <Mountain className="w-5 h-5 text-[#0284c7]" />
              Scenic Stops En Route
            </h3>
            <div className="space-y-3">
              {dest.onTheWaySightseeing.map((s) => (
                <div
                  key={s.name}
                  className="p-3.5 rounded-2xl bg-[#f0f7fb] border border-sky-100"
                >
                  <div className="flex justify-between gap-2 text-sm font-bold text-[#0b2540]">
                    <span>{s.name}</span>
                    <span className="text-xs font-mono text-[#0284c7] shrink-0">
                      {s.distance}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{s.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ocean-card rounded-[24px] p-6 space-y-4">
            <h3 className="text-lg font-extrabold font-display text-[#0b2540] flex items-center gap-2">
              <Hotel className="w-5 h-5 text-[#0284c7]" />
              Great Places to Stay
            </h3>
            <div className="space-y-3">
              {dest.niceHotels.map((h) => (
                <div
                  key={h.name}
                  className="p-3.5 rounded-2xl bg-[#f0f7fb] border border-sky-100"
                >
                  <div className="flex justify-between gap-2 text-sm font-bold text-[#0b2540]">
                    <span>{h.name}</span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-sky-100 text-[#0369a1] shrink-0">
                      {h.tier}
                    </span>
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                    {h.area}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{h.highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="ocean-card rounded-[24px] p-6 space-y-4">
            <h3 className="text-lg font-extrabold font-display text-[#0b2540] flex items-center gap-2">
              <Coffee className="w-5 h-5 text-[#0284c7]" />
              Clean Tea &amp; Restroom Breaks
            </h3>
            <div className="space-y-3">
              {dest.restRoomsAndStops.map((r) => (
                <div
                  key={r.name}
                  className="p-3.5 rounded-2xl bg-[#f0f7fb] border border-sky-100"
                >
                  <div className="text-sm font-bold text-[#0b2540]">
                    {r.name}
                  </div>
                  <div className="text-[11px] text-[#0369a1] font-semibold">
                    {r.location}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{r.features}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ocean-card rounded-[24px] p-6 space-y-4">
            <h3 className="text-lg font-extrabold font-display text-[#0b2540] flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#0284c7]" />
              Local Dishes Worth Trying
            </h3>
            <div className="space-y-3">
              {dest.favoriteFoods.map((f) => (
                <div
                  key={f.dish}
                  className="p-3.5 rounded-2xl bg-[#f0f7fb] border border-sky-100"
                >
                  <div className="text-sm font-bold text-[#0b2540]">
                    {f.dish}
                  </div>
                  <div className="text-[11px] text-[#0369a1] font-semibold">
                    {f.famousAt}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ocean-header text-white rounded-[24px] p-6 sm:p-8 space-y-3">
          <h3 className="text-lg font-extrabold font-display flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-sky-300" />
            Good to Know Before You Go
          </h3>
          <ul className="space-y-2 text-sm text-sky-100 list-disc pl-5">
            {dest.cultureAndTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
