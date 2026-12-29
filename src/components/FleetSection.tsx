import React from 'react';
import { ArrowRight, Briefcase, Check, Phone, Users } from 'lucide-react';
import { FLEET_VEHICLES, type FleetVehicle } from '../data/taxiData';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

interface FleetSectionProps {
  onSelectVehicle: (vehicle: FleetVehicle) => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({
  onSelectVehicle,
}) => {
  const { phoneDisplay, telHref, config } = useSiteConfig();
  const { t } = useLanguage();

  return (
    <section
      id="fleet"
      className="py-12 sm:py-22 bg-white border-y border-sky-200/70"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
              {config.brandName} {config.brandHighlight} {t.fleet.tagSuffix}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0b2540]">
              {t.fleet.heading}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              {t.fleet.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="px-3 py-1.5 rounded-full bg-[#f0f9ff] border border-sky-200 text-[#0369a1]">
                {t.hero.sedan}: ₹{config.fareRates.sedanRatePerKm}/km {t.fleet.baseFormula}
              </span>
              <span className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                {t.fleet.acAvail}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden shadow-lg shadow-[#0b3c5d]/15 border border-sky-200/80 aspect-[16/9]">
              <img
                src="/images/fleet-lineup.jpg"
                alt={`${config.brandName} ${config.brandHighlight} executive sedan and SUV fleet`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082f49]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <span className="text-xs font-bold uppercase tracking-wider bg-[#0b3c5d]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-sky-200/30">
                  {config.brandName} {config.brandHighlight} {t.fleet.verifiedBadge}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FLEET_VEHICLES.map((vehicle) => (
            <div
              key={vehicle.id}
              className={`rounded-2xl p-6 flex flex-col justify-between border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${vehicle.isSpecialFleet
                ? 'ocean-header text-white border-sky-700'
                : 'bg-[#f8fbfe] text-[#0b2540] border-sky-200/80 hover:border-[#0284c7]'
                }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${vehicle.isSpecialFleet
                      ? 'bg-white/15 text-sky-100 border border-white/20'
                      : 'bg-sky-100 text-[#0369a1]'
                      }`}
                  >
                    {vehicle.tag}
                  </span>
                  <span
                    className={`text-xs font-mono font-bold ${vehicle.isSpecialFleet
                      ? 'text-sky-200'
                      : 'text-[#0b3c5d]'
                      }`}
                  >
                    {vehicle.rateLabel}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold font-display leading-snug">
                  {vehicle.name}
                </h3>
                <p
                  className={`text-xs font-semibold mt-0.5 mb-4 ${vehicle.isSpecialFleet ? 'text-sky-300' : 'text-[#0284c7]'
                    }`}
                >
                  {vehicle.category}
                </p>

                <div
                  className={`flex items-center gap-4 text-xs font-semibold py-2.5 px-3 rounded-xl mb-4 ${vehicle.isSpecialFleet
                    ? 'bg-white/10 text-sky-50'
                    : 'bg-white border border-sky-200/70 text-[#0b2540]'
                    }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-sky-500" />
                    {vehicle.seats} {t.fleet.seats}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-sky-500" />
                    {vehicle.luggage} {t.fleet.bags}
                  </span>
                </div>

                <p
                  className={`text-xs leading-relaxed mb-4 ${vehicle.isSpecialFleet ? 'text-[#e0f2fe]' : 'text-slate-700'
                    }`}
                >
                  {vehicle.recommendedFor}
                </p>

                <ul className="space-y-2 mb-6">
                  {vehicle.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-center gap-2 text-xs ${vehicle.isSpecialFleet
                        ? 'text-sky-100'
                        : 'text-slate-700'
                        }`}
                    >
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 ${vehicle.isSpecialFleet
                          ? 'text-sky-300'
                          : 'text-emerald-600'
                          }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {vehicle.isSpecialFleet ? (
                <a
                  href={telHref}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-sky-50 text-[#0b3c5d] text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>{t.fleet.call} {phoneDisplay}</span>
                </a>
              ) : (
                <button
                  onClick={() => onSelectVehicle(vehicle)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0b3c5d] hover:bg-[#0284c7] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{t.fleet.selectBook}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
