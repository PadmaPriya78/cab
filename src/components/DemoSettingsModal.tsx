import React from 'react';
import {
  Check,
  Mail,
  Phone,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';

export const DemoSettingsModal: React.FC = () => {
  const {
    config,
    updateConfig,
    updateFareRates,
    resetConfig,
    isSettingsOpen,
    setSettingsOpen,
    phoneDisplay,
    isCustomized,
  } = useSiteConfig();

  if (!isSettingsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#082f49]/70 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-[24px] shadow-2xl border border-sky-200 overflow-hidden max-h-[92vh] overflow-y-auto animate-modal-in">
        <div className="px-6 py-5 ocean-header text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 text-sky-200 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold font-display">
                Live Demo Settings
              </h3>
              <p className="text-[11px] text-sky-200">
                Change phone, email &amp; fare rates instantly everywhere
              </p>
            </div>
          </div>
          <button
            onClick={() => setSettingsOpen(false)}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white"
            aria-label="Close settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="p-3.5 rounded-xl bg-[#f0f9ff] border border-sky-200 text-xs text-[#0b3c5d] leading-relaxed">
            <strong>Easy to change later:</strong> Edits here save in your
            browser immediately for testing. For permanent defaults, edit{' '}
            <code className="px-1.5 py-0.5 rounded bg-sky-100 font-mono text-[11px]">
              src/config/siteConfig.ts
            </code>
            .
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0369a1]">
              Contact Details (Updates Call, WhatsApp &amp; Gmail Links)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#0284c7]" />
                  Phone / Call Number
                </label>
                <input
                  type="tel"
                  value={config.phoneDigits}
                  onChange={(e) =>
                    updateConfig({
                      phoneDigits: e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 12),
                    })
                  }
                  placeholder="7904548478"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm font-mono font-bold text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                />
                <span className="text-[10px] text-slate-500 mt-0.5 block">
                  Direct dial: tel:+91{config.phoneDigits} (+91 {phoneDisplay})
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-[#0284c7]" />
                  Booking Email (Gmail)
                </label>
                <input
                  type="email"
                  value={config.email}
                  onChange={(e) => updateConfig({ email: e.target.value })}
                  placeholder="kishore.v1663@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm font-medium text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Brand Name (Part 1)
                </label>
                <input
                  type="text"
                  value={config.brandName}
                  onChange={(e) => updateConfig({ brandName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-semibold text-[#0b2540]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Brand Highlight (Blue)
                </label>
                <input
                  type="text"
                  value={config.brandHighlight}
                  onChange={(e) =>
                    updateConfig({ brandHighlight: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-semibold text-[#0b2540]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-sky-100">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0369a1]">
              Fare Calculation Formula
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Sedan ₹/KM
                </label>
                <input
                  type="number"
                  min={1}
                  value={config.fareRates.sedanRatePerKm}
                  onChange={(e) =>
                    updateFareRates({
                      sedanRatePerKm: Number(e.target.value) || 30,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-mono font-bold text-[#0b2540]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Local Base ₹
                </label>
                <input
                  type="number"
                  min={0}
                  value={config.fareRates.localBaseFare}
                  onChange={(e) =>
                    updateFareRates({
                      localBaseFare: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-mono font-bold text-[#0b2540]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Outstation Base ₹
                </label>
                <input
                  type="number"
                  min={0}
                  value={config.fareRates.outstationBaseFare}
                  onChange={(e) =>
                    updateFareRates({
                      outstationBaseFare: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-mono font-bold text-[#0b2540]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Hill Charge ₹
                </label>
                <input
                  type="number"
                  min={0}
                  value={config.fareRates.hillStationCharge}
                  onChange={(e) =>
                    updateFareRates({
                      hillStationCharge: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-mono font-bold text-[#0b2540]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Hourly ₹/Hr
                </label>
                <input
                  type="number"
                  min={0}
                  value={config.fareRates.hourlyRatePerHour}
                  onChange={(e) =>
                    updateFareRates({
                      hourlyRatePerHour: Number(e.target.value) || 350,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-mono font-bold text-[#0b2540]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  SUV Multiplier
                </label>
                <input
                  type="number"
                  step={0.05}
                  min={1}
                  value={config.fareRates.suvMultiplier}
                  onChange={(e) =>
                    updateFareRates({
                      suvMultiplier: Number(e.target.value) || 1.35,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbfe] text-sm font-mono font-bold text-[#0b2540]"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-sky-100">
            <button
              type="button"
              onClick={resetConfig}
              disabled={!isCustomized}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-sky-200 text-xs font-bold text-[#0b3c5d] hover:bg-sky-50 disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Defaults
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0b3c5d] hover:bg-[#0284c7] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm"
            >
              <Check className="w-4 h-4" />
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
