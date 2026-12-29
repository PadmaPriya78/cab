import React from 'react';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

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
  const { t } = useLanguage();

  return (
    <div className="pt-20 sm:pt-28 pb-20 bg-[#f0f7fb] min-h-screen">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0369a1] hover:text-[#0b3c5d]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.common.backHome}
        </button>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0b2540]">
            Policies &amp; Ride Terms
          </h1>
          <p className="text-sm text-slate-600">
            Plain-language rules on cancellations, personal info, and how our
            flat fares work at {config.brandName} {config.brandHighlight}.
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
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === tab.id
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
                Cancellation &amp; Rescheduling
              </h2>
              <p>
                Plans shift — no problem. Call, message on WhatsApp, or email
                our desk anytime to move or cancel a pickup without hoops.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>No Fee Before 3 Hours:</strong> Cancel up to 3 hours
                  ahead of pickup time at zero charge.
                </li>
                <li>
                  <strong>Delayed Flights Covered:</strong> For CJB airport
                  arrivals, we track your flight so waiting stays stress-free.
                </li>
                <li>
                  <strong>Flexible Date Moves:</strong> Shift your pickup date
                  or time for free whenever a cab is available.
                </li>
              </ul>
            </>
          )}

          {activeTab === 'privacy' && (
            <>
              <h2 className="text-2xl font-extrabold font-display text-[#0b2540]">
                How We Handle Your Details
              </h2>
              <p>
                {config.brandName} {config.brandHighlight} only asks for the
                name, phone number, pickup point, and optional email needed to
                dispatch your driver. We never sell or share rider contact info
                with advertisers or third parties.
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
                <div>Phone: +{config.countryCode} {phoneDisplay}</div>
              </div>
            </>
          )}

          {activeTab === 'terms' && (
            <>
              <h2 className="text-2xl font-extrabold font-display text-[#0b2540]">
                Terms &amp; Fare Rules
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Simple Flat-Rate Math:</strong> Quotes use ₹
                  {config.fareRates.sedanRatePerKm}/km (Sedan), ₹
                  {config.fareRates.localBaseFare} local/airport base, ₹
                  {config.fareRates.outstationBaseFare} outstation base, and ₹
                  {config.fareRates.hillStationCharge} ghat fee on hill routes,
                  rounded up cleanly to the nearest ₹{config.fareRates.roundUpTo}.
                </li>
                <li>
                  <strong>No Peak Multipliers:</strong> Rain, early mornings,
                  and busy weekends keep the same formula without surge pricing.
                </li>
                <li>
                  <strong>Ghat &amp; Wildlife Gates:</strong> Forest checkpost
                  cut-offs (such as the 6:00 PM Aliyar uphill close for
                  Valparai) are always followed for passenger and wildlife safety.
                </li>
                <li>
                  <strong>Tolls &amp; State Permits:</strong> Highway tolls or
                  interstate entry permits (Kerala / Karnataka) are confirmed
                  clearly with you before the car starts.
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
              Call +{config.countryCode} {phoneDisplay}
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
