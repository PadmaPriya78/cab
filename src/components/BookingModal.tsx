import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone, X } from 'lucide-react';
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

export interface BookingPrefill {
  from?: string;
  to?: string;
  destinationLabel?: string;
  vehicleClass?: VehicleClass;
  tripMode?: TripMode;
  category?: TripCategory;
  distanceKm?: number;
  hourlyHours?: number;
  date?: string;
  time?: string;
  estimatedFare?: number;
}

export interface ConfirmedBookingData {
  from: string;
  to: string;
  tripTypeLabel: string;
  vehicle: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  estimatedFare: number;
  distanceKm: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill: BookingPrefill;
  onConfirm: (data: ConfirmedBookingData) => void;
}

const tomorrowStr = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

function useModalEffects(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  prefill,
  onConfirm,
}) => {
  const { config, isCustomized, phoneDisplay, telHref, whatsAppHref, mailtoHref } =
    useSiteConfig();
  const { t } = useLanguage();

  const [tripMode, setTripMode] = useState<TripMode>('oneway');
  const [from, setFrom] = useState(PICKUP_LOCATIONS[0]);
  const [to, setTo] = useState(DESTINATION_OPTIONS[0].label);
  const [hourlyHours, setHourlyHours] = useState(4);
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('sedan');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [date, setDate] = useState(tomorrowStr);
  const [time, setTime] = useState('08:00');

  useModalEffects(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      setTripMode(prefill.tripMode || 'oneway');
      setFrom(prefill.from || PICKUP_LOCATIONS[0]);
      setTo(prefill.to || DESTINATION_OPTIONS[0].label);
      setHourlyHours(prefill.hourlyHours || 4);
      setVehicleClass(prefill.vehicleClass || 'sedan');
      setDate(prefill.date || tomorrowStr());
      setTime(prefill.time || '08:00');
    }
  }, [isOpen, prefill]);

  const matchedDest = useMemo(() => {
    const exact = DESTINATION_OPTIONS.find((d) => d.label === to);
    if (exact) return exact;
    if (prefill.destinationLabel && to === prefill.to) {
      return DESTINATION_OPTIONS.find(
        (d) => d.label === prefill.destinationLabel
      );
    }
    return undefined;
  }, [to, prefill.destinationLabel, prefill.to]);

  const fare = useMemo(() => {
    const dist = matchedDest?.distanceKm || prefill.distanceKm || 88;
    const cat = matchedDest?.category || prefill.category || 'outstation';
    return calculateTripFare({
      distanceKm: dist,
      category: cat,
      vehicle: vehicleClass,
      tripMode,
      rates: config.fareRates,
      exactSedanOneWayOverride: isCustomized
        ? undefined
        : matchedDest?.exactSedan,
      exactSuvOneWayOverride: isCustomized ? undefined : matchedDest?.exactSuv,
      hourlyHours,
    });
  }, [matchedDest, prefill, vehicleClass, tripMode, config.fareRates, isCustomized, hourlyHours]);

  if (!isOpen) return null;

  const isExactPrefill =
    !isCustomized &&
    prefill.estimatedFare &&
    from === prefill.from &&
    to === prefill.to &&
    vehicleClass === (prefill.vehicleClass || 'sedan') &&
    tripMode === (prefill.tripMode || 'oneway') &&
    (tripMode !== 'hourly' || hourlyHours === (prefill.hourlyHours || 4));

  const displayFare = isExactPrefill ? prefill.estimatedFare! : fare.roundedTotal;

  const vehicleLabel =
    vehicleClass === 'sedan'
      ? 'Executive Sedan (Swift Dzire / Etios)'
      : 'Prime SUV (Ertiga / 6-7 Seater)';

  const finalTo =
    tripMode === 'hourly'
      ? `${hourlyHours} Hours / ${hourlyHours * config.fareRates.hourlyFreeKmPerHour} KM City Rental`
      : to;

  const tripTypeLabel =
    tripMode === 'oneway'
      ? 'One-Way'
      : tripMode === 'roundtrip'
      ? 'Round Trip'
      : `Hourly Rental (${hourlyHours} Hrs)`;

  const messageBody = `Hi ${config.brandName} ${config.brandHighlight} team, I'd like to reserve this ride:\n\n• Trip: ${tripTypeLabel}\n• From: ${from}\n• To: ${finalTo}\n• Car: ${vehicleLabel}\n• Flat Fare Shown: ${formatINR(
    displayFare
  )}\n• Pickup Time: ${date} at ${time}\n• Name: ${
    name || 'Traveller'
  }\n• Mobile: ${phone || 'Will share on call'}\n${
    customerEmail ? `• Email: ${customerEmail}\n` : ''
  }\nPlease confirm cab availability.`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({
      from,
      to: finalTo,
      tripTypeLabel,
      vehicle: vehicleLabel,
      date,
      time,
      name: name.trim() || 'Valued Traveller',
      phone: phone.trim(),
      email: customerEmail.trim(),
      estimatedFare: displayFare,
      distanceKm: fare.effectiveKm,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#082f49]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${t.booking.titlePrefix} ${config.brandName} ${config.brandHighlight}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl border border-sky-200 overflow-hidden max-h-[92dvh] overflow-y-auto animate-modal-in">
        <div className="px-5 sm:px-6 py-4 sm:py-5 ocean-header text-white flex items-center justify-between sticky top-0 z-10">
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-extrabold font-display truncate">
              {t.booking.titlePrefix} {config.brandName} {config.brandHighlight}
            </h3>
            <p className="text-[11px] sm:text-xs text-sky-200 mt-0.5 truncate">
              {t.booking.subtitle} {config.email}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-3.5 sm:space-y-4">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#dcebf4]">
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
                className={`py-2 rounded-lg text-xs font-bold transition-all ${
                  tripMode === tab.id
                    ? 'bg-[#0b3c5d] text-white shadow-sm'
                    : 'text-[#0b3c5d]/80 hover:text-[#0b3c5d]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                {t.booking.pickup}
              </label>
              <input
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                list="pickup-suggestions"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm font-semibold text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
              />
              <datalist id="pickup-suggestions">
                {PICKUP_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} />
                ))}
              </datalist>
            </div>

            {tripMode === 'hourly' ? (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  {t.hero.hourlyPkg}
                </label>
                <select
                  value={hourlyHours}
                  onChange={(e) => setHourlyHours(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm font-semibold text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                >
                  {HOURLY_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.hours}>
                      {pkg.hours} {t.routes.hours} ·{' '}
                      {pkg.hours * config.fareRates.hourlyFreeKmPerHour} KM
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  {t.booking.dropoff}
                </label>
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  list="dest-suggestions"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm font-semibold text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
                />
                <datalist id="dest-suggestions">
                  {DESTINATION_OPTIONS.map((d) => (
                    <option key={d.label} value={d.label} />
                  ))}
                </datalist>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setVehicleClass('sedan')}
              className={`p-3 rounded-2xl border-2 text-left transition-all ${
                vehicleClass === 'sedan'
                  ? 'border-[#0284c7] bg-[#f0f9ff]'
                  : 'border-sky-100 hover:border-sky-300'
              }`}
            >
              <div className="text-sm font-extrabold text-[#0b2540]">
                {t.booking.sedanTitle}
              </div>
              <div className="text-[11px] text-slate-600">
                {t.hero.sedanMeta}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setVehicleClass('suv')}
              className={`p-3 rounded-2xl border-2 text-left transition-all ${
                vehicleClass === 'suv'
                  ? 'border-[#0284c7] bg-[#f0f9ff]'
                  : 'border-sky-100 hover:border-sky-300'
              }`}
            >
              <div className="text-sm font-extrabold text-[#0b2540]">
                {t.booking.suvTitle}
              </div>
              <div className="text-[11px] text-slate-600">
                {t.hero.suvMeta}
              </div>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                {t.booking.fullName}
              </label>
              <input
                type="text"
                placeholder="e.g. Karthik Raj"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                {t.booking.mobile}
              </label>
              <input
                type="tel"
                placeholder="e.g. 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] focus:bg-white text-sm text-[#0b2540] focus:outline-none focus:ring-2 focus:ring-[#0284c7]/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
            <div className="min-w-0">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                {t.booking.date}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-w-0 px-2.5 sm:px-3 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs font-semibold text-[#0b2540]"
              />
            </div>
            <div className="min-w-0">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                {t.booking.time}
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full min-w-0 px-2.5 sm:px-3 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs font-semibold text-[#0b2540]"
              />
            </div>
            <div className="col-span-2 sm:col-span-1 min-w-0">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                {t.booking.emailOpt}
              </label>
              <input
                type="email"
                placeholder="you@mail.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full min-w-0 px-3 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs text-[#0b2540]"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#f0f9ff] border border-sky-200 p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0369a1]">
                {t.booking.estFixedFare}
              </div>
              <div className="text-xs text-slate-600">
                {tripTypeLabel} · {fare.effectiveKm} KM
              </div>
            </div>
            <div className="text-2xl font-extrabold font-mono text-[#0b3c5d] tabular-nums">
              {formatINR(displayFare)}
            </div>
          </div>

          <div className="text-[11px] text-slate-600 flex items-center justify-between px-1">
            <span>{t.booking.needLuxury}</span>
            <a
              href={telHref}
              className="font-bold text-[#0369a1] hover:underline inline-flex items-center gap-1 tabular-nums"
            >
              <Phone className="w-3 h-3" />
              {t.hero.callBtn} {phoneDisplay}
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <a
              href={whatsAppHref(messageBody)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.booking.whatsapp}</span>
            </a>
            <a
              href={mailtoHref(
                `Cab Booking: ${from} to ${finalTo} (${date})`,
                messageBody
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-xl bg-[#f0f9ff] hover:bg-[#e0f2fe] border border-sky-200 text-[#0b3c5d] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0284c7]" />
              <span>{t.booking.sendEmail}</span>
            </a>
            <button
              type="submit"
              className="py-3 px-4 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-colors"
            >
              {t.booking.confirm}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: ConfirmedBookingData | null;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  booking,
}) => {
  const { config, phoneDisplay, telHref, whatsAppHref, mailtoHref } =
    useSiteConfig();
  const { t } = useLanguage();

  useModalEffects(isOpen && Boolean(booking), onClose);

  if (!isOpen || !booking) return null;

  const summary = `Hi ${config.brandName} ${config.brandHighlight} team, here is my ride request:\n\n• Trip: ${booking.tripTypeLabel}\n• Route: ${booking.from} → ${booking.to}\n• Car: ${booking.vehicle}\n• Flat Fare Shown: ${formatINR(
    booking.estimatedFare
  )} (${booking.distanceKm} KM)\n• Pickup Time: ${booking.date} at ${booking.time}\n• Name: ${booking.name}\n• Mobile: ${booking.phone || 'Will share on call'}\n${
    booking.email ? `• Email: ${booking.email}\n` : ''
  }\nPlease share driver details once assigned.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#082f49]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.booking.readyTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl border border-sky-200 p-5 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center max-h-[92dvh] overflow-y-auto animate-modal-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-sky-50 text-[#0b3c5d] hover:bg-sky-100"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-16 h-16 rounded-full bg-sky-100 text-[#0284c7] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <h3 className="text-2xl font-extrabold font-display text-[#0b2540] mb-1">
          {t.booking.readyTitle}
        </h3>
        <p className="text-xs text-slate-600 mb-5">
          {t.booking.readySub}{' '}
          <strong className="text-[#0b2540]">{booking.name}</strong>.{' '}
          {t.booking.readyDesc}
        </p>

        <div className="bg-[#f0f7fb] rounded-2xl border border-sky-200/80 p-4 text-left text-xs space-y-2 mb-5 font-mono">
          <div className="flex justify-between gap-2 pb-2 border-b border-sky-200/60">
            <span className="text-slate-500">{t.booking.route}</span>
            <span className="font-bold text-[#0b2540] text-right">
              {booking.from} → {booking.to}
            </span>
          </div>
          <div className="flex justify-between gap-2 pb-2 border-b border-sky-200/60">
            <span className="text-slate-500">{t.booking.vehicle}</span>
            <span className="text-[#0b2540] text-right">{booking.vehicle}</span>
          </div>
          <div className="flex justify-between gap-2 pb-2 border-b border-sky-200/60">
            <span className="text-slate-500">{t.booking.when}</span>
            <span className="text-[#0b2540]">
              {booking.date} · {booking.time}
            </span>
          </div>
          <div className="flex justify-between gap-2 items-center pt-1">
            <span className="text-slate-500">{t.booking.fixedFare}</span>
            <span className="text-lg font-extrabold text-[#0369a1] tabular-nums">
              {formatINR(booking.estimatedFare)}
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          <a
            href={telHref}
            className="w-full py-3 px-4 rounded-xl bg-[#0b3c5d] hover:bg-[#0369a1] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 tabular-nums transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>{t.booking.callNow} (+{config.countryCode} {phoneDisplay})</span>
          </a>
          <a
            href={mailtoHref(
              `Cab Booking: ${booking.from} to ${booking.to} (${booking.date})`,
              summary
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-[#f0f9ff] hover:bg-[#e0f2fe] border border-sky-200 text-[#0b3c5d] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <Mail className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span className="truncate">{t.booking.emailTo} {config.email}</span>
          </a>
          <a
            href={whatsAppHref(summary)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.booking.sendWa}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
