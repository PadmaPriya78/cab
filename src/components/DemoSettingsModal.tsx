import React, { useEffect, useState } from 'react';
import {
  Check,
  Lock,
  LogOut,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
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

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const handleClose = () => {
    setIsUnlocked(false);
    setPinInput('');
    setPinError('');
    setSettingsOpen(false);
  };

  useEffect(() => {
    if (!isSettingsOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSettingsOpen]);

  if (!isSettingsOpen) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === config.adminPin) {
      setIsUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('Incorrect admin passcode. Access denied.');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setPinInput('');
    setPinError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#06263d]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isUnlocked ? 'Admin Settings' : 'Admin Access Only'}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl border border-sky-200 overflow-hidden max-h-[92dvh] overflow-y-auto animate-modal-in pb-[env(safe-area-inset-bottom)]">
        <div className="px-6 py-5 ocean-header text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 text-[#7dd3fc] flex items-center justify-center">
              {isUnlocked ? (
                <SlidersHorizontal className="w-4 h-4" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-extrabold font-display">
                {isUnlocked ? 'Admin Settings' : 'Admin Access Only'}
              </h3>
              <p className="text-[11px] text-[#e0f2fe]">
                {isUnlocked
                  ? 'Manage contact phone, Gmail & fare calculation rates'
                  : 'Enter admin passcode to edit website details'}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isUnlocked ? (
          <form onSubmit={handleUnlock} className="p-6 space-y-4">
            <div className="p-3.5 rounded-xl bg-[#f0f9ff] border border-sky-200 flex items-start gap-2.5 text-xs text-[#06263d] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
              <span>
                Editing phone number, Gmail, brand name, and fare rates is
                restricted to the site administrator.
              </span>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#06263d] mb-1.5">
                Admin Passcode
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder="Enter admin passcode"
                autoFocus
                required
                className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm font-semibold text-[#06263d] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
              />
              {pinError && (
                <p className="text-xs font-bold text-red-600 mt-1.5">
                  {pinError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-xl border border-sky-200 text-xs font-bold text-[#06263d] hover:bg-sky-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#06263d] hover:bg-[#0284c7] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                Unlock
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 space-y-5">
            <div className="p-3.5 rounded-xl bg-[#f0f9ff] border border-sky-200 text-xs text-[#06263d] leading-relaxed">
              <strong>Admin Note:</strong> Live edits preview in this browser
              only. For permanent public updates (and to change the admin
              passcode), edit{' '}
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
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm font-mono font-bold text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">
                    Direct dial: tel:+{config.countryCode}
                    {config.phoneDigits} (+{config.countryCode} {phoneDisplay})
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
                    placeholder="bookings@yourdomain.com"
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

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-sky-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetConfig}
                  disabled={!isCustomized}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sky-200 text-xs font-bold text-[#0b3c5d] hover:bg-sky-50 disabled:opacity-40"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleLock}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sky-200 text-xs font-bold text-slate-600 hover:text-[#06263d] hover:bg-sky-50"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Lock
                </button>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#06263d] hover:bg-[#0284c7] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm"
              >
                <Check className="w-4 h-4" />
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
