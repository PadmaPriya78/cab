import React from 'react';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';

export type PolicyTab = 'cancellation' | 'privacy' | 'terms';

interface PoliciesPageProps {
  activeTab: PolicyTab;
  onTabChange: (tab: PolicyTab) => void;
  onBack: () => void;
}

export const PoliciesPage: React.FC<PoliciesPageProps> = ({
  activeTab,
  onTabChange,
  onBack,
}) => {
  const { config, phoneDisplay, telHref, mailtoHref } = useSiteConfig();

  return (
    <div className="pt-28 pb-20 bg-[#f0f7fb] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0369a1] hover:text-[#0b3c5d]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0b2540]">
            Policies &amp; Terms
          </h1>
          <p className="text-sm text-slate-600">
            Clear cancellation rules, privacy practices, and transparent fare
            terms for {config.brandName} {config.brandHighlight}.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'cancellation', label: 'Cancellation & Refund' },
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'terms', label: 'Terms & Conditions' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${activeTab === tab.id
                ? 'bg-[#0b3c5d] text-white shadow-sm'
                : 'bg-white border border-sky-200 text-[#0b3c5d] hover:bg-sky-50'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="ocean-card rounded-[24px] p-6 sm:p-10 space-y-6 text-sm text-slate-600 leading-relaxed">
          {activeTab === 'cancellation' && (
            <>
              <h2 className="text-2xl font-extrabold font-display text-[#0b2540]">
                Cancellation &amp; Refund Policy
              </h2>
              <p>
                We understand travel plans change. You can cancel or reschedule
                your booking directly via phone, WhatsApp, or email with zero
                hassle.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Free Cancellation (₹0):</strong> Cancel up to 3 hours
                  before scheduled pickup time with zero cancellation fee.
                </li>
                <li>
                  <strong>Late Cancellation (After Dispatch):</strong> A nominal{' '}
                  <strong>₹300 driver mobilization fee</strong> applies if
                  cancelled after the driver has already been dispatched.
                </li>
                <li>
                  <strong>Flight Delays:</strong> Airport (CJB) pickups include
                  zero waiting charges and complimentary arrival tracking for
                  delayed flights.
                </li>
                <li>
                  <strong>Rescheduling:</strong> Date or time changes are free
                  of charge subject to cab availability.
                </li>
              </ul>
            </>
          )}

          {activeTab === 'privacy' && (
            <>
              <h2 className="text-2xl font-extrabold font-display text-[#0b2540]">
                Privacy Policy
              </h2>
              <p>
                {config.brandName} {config.brandHighlight} collects only the
                pickup details, contact number, and email you provide in order
                to coordinate your cab booking. We do not sell customer data to
                third parties.
              </p>
              <div className="p-4 rounded-2xl bg-[#f0f7fb] border border-sky-200 font-mono text-xs text-[#0b2540] space-y-1">
                <div>
                  <strong>
                    {config.brandName} {config.brandHighlight} Privacy Desk
                  </strong>
                </div>
                <div>{config.address}</div>
                <div>
                  Email:{' '}
                  <a
                    href={mailtoHref('Privacy Inquiry', 'Hello Privacy Desk,')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0369a1] underline"
                  >
                    {config.email}
                  </a>
                </div>
                <div>Phone: +91 {phoneDisplay}</div>
              </div>
            </>
          )}

          {activeTab === 'terms' && (
            <>
              <h2 className="text-2xl font-extrabold font-display text-[#0b2540]">
                Terms &amp; Conditions
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Transparent Fixed Fares:</strong> Destination fares
                  are calculated using ₹{config.fareRates.sedanRatePerKm}/km
                  (Sedan), ₹{config.fareRates.localBaseFare} local / out-of-city
                  base fare (e.g. Isha Yoga Center &amp; city airport transfers),
                  ₹{config.fareRates.outstationBaseFare} outstation base fare,
                  and ₹{config.fareRates.hillStationCharge} ghat charge on hill
                  station routes, rounded up to the nearest ₹
                  {config.fareRates.roundUpTo}.
                </li>
                <li>
                  <strong>Zero Surge Pricing:</strong> We do not apply
                  algorithmic surge multipliers during rain or peak hours.
                </li>
                <li>
                  <strong>Hill Station Checkpoints:</strong> Forest Department
                  gate timings (e.g., Aliyar 6:00 PM closure for Valparai) must
                  be respected for passenger and wildlife safety.
                </li>
                <li>
                  <strong>Tolls &amp; Interstate Permits:</strong> Any highway
                  tolls or state entry permits (Kerala/Karnataka) are confirmed
                  transparently before dispatch.
                </li>
              </ul>
            </>
          )}

          <div className="pt-6 border-t border-sky-100 flex flex-wrap items-center gap-3">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b3c5d] text-white text-xs font-extrabold tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              Call +91 {phoneDisplay}
            </a>
            <a
              href={mailtoHref(
                `Policy Question — ${config.brandName} ${config.brandHighlight}`,
                'Hello,\n\nI have a question regarding your policies.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f0f9ff] border border-sky-200 text-[#0b3c5d] text-xs font-bold"
            >
              <Mail className="w-3.5 h-3.5 text-[#0284c7]" />
              Email {config.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
