import React from 'react';
import { ArrowRight, Clock, MapPin, Mountain } from 'lucide-react';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { FEATURED_DESTINATION_IMAGES } from '../data/taxiData';
import { formatINR } from '../utils/fareCalculator';
import { useLanguage } from '../context/LanguageContext';

interface DestinationsSectionProps {
  onViewAll: () => void;
  onViewDetail: (id: string) => void;
  onBookDestination: (
    destName: string,
    distanceKm: number,
    isHill: boolean
  ) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onViewAll,
  onViewDetail,
  onBookDestination,
}) => {
  const { t } = useLanguage();
  const featured = DESTINATIONS_DATA.slice(0, 4);

  return (
    <section id="destinations" className="py-12 sm:py-22 bg-[#f0f7fb]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
              {t.destinations.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0b2540]">
              {t.destinations.heading}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {t.destinations.subtitle}
            </p>
          </div>
          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-sky-200 hover:border-[#0284c7] text-[#0b3c5d] text-sm font-bold shadow-sm transition-all self-start md:self-auto"
          >
            <span>{t.destinations.all10}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((dest) => {
            const imgSrc =
              FEATURED_DESTINATION_IMAGES[dest.id] || '/images/dest-ooty.jpg';
            return (
              <div
                key={dest.id}
                className="group ocean-card rounded-[24px] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <button
                    onClick={() => onViewDetail(dest.id)}
                    className="relative block w-full aspect-[4/3] overflow-hidden text-left"
                  >
                    <img
                      src={imgSrc}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06263d]/90 via-[#06263d]/30 to-transparent" />
                    <div className="absolute top-3 left-3">
                      {dest.isHillStation && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0284c7]/95 text-white text-[10px] font-bold backdrop-blur-sm">
                          <Mountain className="w-3 h-3" />
                          {t.destinations.hillStation}
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                      <span className="inline-flex items-center gap-1 bg-[#082f49]/65 backdrop-blur-md px-2.5 py-1 rounded-full">
                        <MapPin className="w-3 h-3 text-sky-300" />
                        {dest.distanceFromCbe}
                      </span>
                      <span className="inline-flex items-center gap-1 bg-[#082f49]/65 backdrop-blur-md px-2.5 py-1 rounded-full">
                        <Clock className="w-3 h-3 text-sky-300" />
                        {dest.driveTime}
                      </span>
                    </div>
                  </button>

                  <div className="p-5">
                    <h3 className="text-lg font-extrabold font-display text-[#0b2540] group-hover:text-[#0284c7] transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#0369a1] mt-0.5 mb-2.5">
                      {dest.tagline}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {dest.aboutCity}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-sky-100 flex items-center justify-between gap-2">
                  <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {t.destinations.sedanFixed}
                    </div>
                    <div className="text-lg font-extrabold font-mono text-[#0b3c5d] tabular-nums">
                      {formatINR(dest.fixedFareSedan)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onViewDetail(dest.id)}
                      className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#0b3c5d] border border-sky-200/70 text-xs font-bold transition-colors"
                    >
                      {t.destinations.guide}
                    </button>
                    <button
                      onClick={() =>
                        onBookDestination(
                          dest.name,
                          parseInt(dest.distanceFromCbe, 10) || 80,
                          dest.isHillStation
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-extrabold transition-colors"
                    >
                      {t.destinations.book}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
