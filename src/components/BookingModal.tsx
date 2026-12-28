import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { DESTINATION_OPTIONS, PICKUP_LOCATIONS } from '../data/taxiData';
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

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  prefill,
  onConfirm,
}) => {
  const { config, phoneDisplay, telHref, whatsAppHref, mailtoHref } =
    useSiteConfig();
  const { t } = useLanguage();

  const [tripMode, setTripMode] = useState<TripMode>('oneway');
  const [from, setFrom] = useState(PICKUP_LOCATIONS[0]);
  const [to, setTo] = useState(DESTINATION_OPTIONS[0].label);
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('sedan');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [date, setDate] = useState(tomorrowStr);
  const [time, setTime] = useState('08:00');

  useEffect(() => {
    if (isOpen) {
      setTripMode(prefill.tripMode || 'oneway');
      setFrom(prefill.from || PICKUP_LOCATIONS[0]);
      setTo(prefill.to || DESTINATION_OPTIONS[0].label);
      setVehicleClass(prefill.vehicleClass || 'sedan');
      setDate(prefill.date || tomorrowStr());
      setTime(prefill.time || '08:00');
    }
  }, [isOpen, prefill]);

  const matchedDest = useMemo(
    () => DESTINATION_OPTIONS.find((d) => d.label === to),
    [to]
  );

  const fare = useMemo(() => {
    const dist = matchedDest?.distanceKm || prefill.distanceKm || 88;
    const cat = matchedDest?.category || prefill.category || 'outstation';
    return calculateTripFare({
      distanceKm: dist,
      category: cat,
      vehicle: vehicleClass,
      tripMode,
      rates: config.fareRates,
      exactSedanOneWayOverride: matchedDest?.exactSedan,
      exactSuvOneWayOverride: matchedDest?.exactSuv,
      hourlyHours: prefill.hourlyHours || 4,
    });
  }, [matchedDest, prefill, vehicleClass, tripMode, config.fareRates]);

  if (!isOpen) return null;

  const displayFare =
    prefill.estimatedFare &&
    from === prefill.from &&
    to === prefill.to &&
    vehicleClass === (prefill.vehicleClass || 'sedan') &&
    tripMode === (prefill.tripMode || 'oneway')
      ? prefill.estimatedFare
      : fare.roundedTotal;

  const vehicleLabel =
    vehicleClass === 'sedan'
      ? 'Executive Sedan (Swift Dzire / Etios)'
      : 'Prime SUV (Ertiga / 6-7 Seater)';

  const tripTypeLabel =
    tripMode === 'oneway'
      ? 'One-Way'
      : tripMode === 'roundtrip'
      ? 'Round Trip'
      : `Hourly Rental (${prefill.hourlyHours || 4} Hrs)`;

  const messageBody = `Hello ${config.brandName} ${config.brandHighlight}! I would like to book a cab:\n\n• Trip Type: ${tripTypeLabel}\n• Pickup: ${from}\n• Drop-off: ${to}\n• Vehicle: ${vehicleLabel}\n• Fixed Fare Estimate: ${formatINR(
    displayFare
  )}\n• Date & Time: ${date} at ${time}\n• Name: ${
    name || 'Customer'
  }\n• Phone: ${phone || 'Not provided'}\n${
    customerEmail ? `• Email: ${customerEmail}\n` : ''
  }\nPlease confirm cab availability.`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({
      from,
      to,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#082f49]/65 backdrop-blur-sm">
      <div className="relative w-full max-w-xl bg-white rounded-[24px] shadow-2xl border border-sky-200 overflow-hidden max-h-[92vh] overflow-y-auto animate-modal-in">
        <div className="px-6 py-5 ocean-header text-white flex items-center justify-between">
          <div>
            <h3 className="text-xl font-extrabold font-display">
              {t.booking.titlePrefix} {config.brandName} {config.brandHighlight}
            </h3>
            <p className="text-xs text-sky-200 mt-0.5">
              {t.booking.subtitle} {config.email}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#dcebf4]">
            {(
              [
                { id: 'oneway', label: 'One-Way' },
                { id: 'roundtrip', label: 'Round Trip' },
                { id: 'hourly', label: 'Hourly' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTripMode(t.id)}
                className={`py-2 rounded-lg text-xs font-bold transition-all ${
                  tripMode === t.id
                    ? 'bg-[#0b3c5d] text-white shadow-sm'
                    : 'text-[#0b3c5d]/80 hover:text-[#0b3c5d]'
                }`}
              >
                {t.label}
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
                Dzire / Etios · 4 Seats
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
                Ertiga · 6–7 Seats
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

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs font-semibold text-[#0b2540]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs font-semibold text-[#0b2540]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Email (opt.)
              </label>
              <input
                type="email"
                placeholder="you@mail.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbfe] text-xs text-[#0b2540]"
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
            <span>Need Innova Crysta / Urbania?</span>
            <a
              href={telHref}
              className="font-bold text-[#0369a1] hover:underline inline-flex items-center gap-1 tabular-nums"
            >
              <Phone className="w-3 h-3" />
              Call {phoneDisplay}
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
                `Cab Booking: ${from} to ${to} (${date})`,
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

  if (!isOpen || !booking) return null;

  const summary = `Hello ${config.brandName} ${config.brandHighlight}! I just submitted a booking request:\n\n• Trip: ${booking.tripTypeLabel}\n• Route: ${booking.from} → ${booking.to}\n• Vehicle: ${booking.vehicle}\n• Fixed Fare Estimate: ${formatINR(
    booking.estimatedFare
  )} (${booking.distanceKm} KM)\n• Date & Time: ${booking.date} at ${booking.time}\n• Name: ${booking.name}\n• Phone: ${booking.phone || 'Will share on call'}\n${
    booking.email ? `• Email: ${booking.email}\n` : ''
  }\nPlease confirm driver assignment.`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#082f49]/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-[24px] shadow-2xl border border-sky-200 p-6 sm:p-8 text-center animate-modal-in">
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
            <span className="text-slate-500">Route</span>
            <span className="font-bold text-[#0b2540] text-right">
              {booking.from} → {booking.to}
            </span>
          </div>
          <div className="flex justify-between gap-2 pb-2 border-b border-sky-200/60">
            <span className="text-slate-500">Vehicle</span>
            <span className="text-[#0b2540] text-right">{booking.vehicle}</span>
          </div>
          <div className="flex justify-between gap-2 pb-2 border-b border-sky-200/60">
            <span className="text-slate-500">When</span>
            <span className="text-[#0b2540]">
              {booking.date} · {booking.time}
            </span>
          </div>
          <div className="flex justify-between gap-2 items-center pt-1">
            <span className="text-slate-500">Fixed Fare</span>
            <span className="text-lg font-extrabold text-[#0369a1] tabular-nums">
              {formatINR(booking.estimatedFare)}
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          {/* Direct normal phone call */}
          <a
            href={telHref}
            className="w-full py-3 px-4 rounded-xl bg-[#0b3c5d] hover:bg-[#0369a1] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 tabular-nums transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>{t.booking.callNow} (+91 {phoneDisplay})</span>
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
            <Mail className="w-4 h-4 text-[#0284c7]" />
            <span>{t.booking.emailTo} {config.email}</span>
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
