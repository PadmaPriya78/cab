import React from 'react';
import { Phone, SlidersHorizontal } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

interface FloatingContactBarProps {
  onOpenBooking: () => void;
}

/** Recognizable WhatsApp logo SVG */
const WhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.18-3.46-8.42ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.51-5.26C2.17 6.46 6.61 2.02 12.06 2.02c2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

/** Recognizable Gmail 'M' logo SVG */
const GmailLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#EA4335" d="M22 6.2V18a2 2 0 0 1-2 2h-2.4V10.6L12 14.8 6.4 10.6V20H4a2 2 0 0 1-2-2V6.2c0-1.48 1.69-2.32 2.88-1.43L12 10.12l7.12-5.35C20.31 3.88 22 4.72 22 6.2Z" />
    <path fill="#4285F4" d="M2 6.2V18a2 2 0 0 0 2 2h2.4V10.6L2 7.3Z" />
    <path fill="#34A853" d="M22 6.2V18a2 2 0 0 1-2 2h-2.4V10.6L22 7.3Z" />
    <path fill="#FBBC05" d="M17.6 10.6 12 14.8 6.4 10.6 4.88 4.77 12 10.12l7.12-5.35Z" />
  </svg>
);

export const FloatingContactBar: React.FC<FloatingContactBarProps> = ({
  onOpenBooking,
}) => {
  const {
    config,
    phoneDisplay,
    telHref,
    whatsAppHref,
    mailtoHref,
    setSettingsOpen,
  } = useSiteConfig();
  const { t } = useLanguage();

  const emailLink = mailtoHref(
    `Cab Inquiry — ${config.brandName} ${config.brandHighlight}`,
    `Hello ${config.brandName} ${config.brandHighlight},\n\nI would like to book a cab.\n\nPickup:\nDestination:\nDate & Time:\n`
  );

  return (
    <>
      {/* Mobile sticky bottom action bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 sm:hidden bg-white/95 backdrop-blur-xl border-t border-sky-200 px-3 py-2 shadow-[0_-8px_24px_rgba(6,38,61,0.14)]">
        <div className="grid grid-cols-4 gap-2">
          <a
            href={telHref}
            className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl bg-[#06263d] text-white font-bold text-[11px]"
          >
            <Phone className="w-4 h-4" />
            <span>{t.quick.callShort}</span>
          </a>
          <a
            href={whatsAppHref(
              `Hello ${config.brandName} ${config.brandHighlight}! I would like to book a cab.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 text-white font-bold text-[11px]"
          >
            <WhatsAppLogo className="w-4 h-4" />
            <span>{t.quick.whatsapp}</span>
          </a>
          <a
            href={emailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl bg-[#f0f9ff] border border-sky-200 text-[#06263d] font-bold text-[11px]"
          >
            <GmailLogo className="w-4 h-4" />
            <span>{t.quick.gmail}</span>
          </a>
          <button
            onClick={onOpenBooking}
            className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-xl bg-[#0284c7] text-white font-bold text-[11px]"
          >
            <span>{t.quick.book}</span>
            <span className="text-sky-100 leading-none">{t.quick.cab}</span>
          </button>
        </div>
      </div>

      {/* Desktop expanded labeled side action panel pinned neatly at the right edge */}
      <aside
        aria-label="Quick Contact Actions"
        className="hidden sm:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 flex-col gap-2 p-2.5 w-[156px] rounded-2xl bg-[#06263d] border border-sky-300/45 shadow-2xl shadow-[#041827]/55"
      >
        <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7dd3fc] text-center pb-1 border-b border-sky-300/25">
          {t.quick.header}
        </div>

        {/* Direct Normal Phone Call */}
        <a
          href={telHref}
          aria-label={`Call ${phoneDisplay}`}
          className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl bg-white hover:bg-sky-50 text-[#06263d] shadow-sm transition-all active:scale-[0.98]"
        >
          <span className="w-8 h-8 rounded-lg bg-[#0284c7] text-white flex items-center justify-center shrink-0">
            <Phone className="w-4 h-4" />
          </span>
          <span className="leading-tight text-left min-w-0">
            <span className="block text-[12px] font-extrabold text-[#06263d]">
              {t.quick.callNow}
            </span>
            <span className="block text-[10px] font-bold text-[#0369a1] tabular-nums truncate">
              {phoneDisplay}
            </span>
          </span>
        </a>

        {/* WhatsApp */}
        <a
          href={whatsAppHref(
            `Hello ${config.brandName} ${config.brandHighlight}! I would like to book a cab.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all active:scale-[0.98]"
        >
          <span className="w-8 h-8 rounded-lg bg-white text-emerald-600 flex items-center justify-center shrink-0">
            <WhatsAppLogo className="w-5 h-5" />
          </span>
          <span className="leading-tight text-left">
            <span className="block text-[12px] font-extrabold text-white">
              {t.quick.whatsapp}
            </span>
            <span className="block text-[10px] font-medium text-emerald-100">
              {t.quick.chat247}
            </span>
          </span>
        </a>

        {/* Gmail */}
        <a
          href={emailLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Send email via Gmail"
          className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl bg-white hover:bg-sky-50 text-[#06263d] shadow-sm transition-all active:scale-[0.98]"
        >
          <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
            <GmailLogo className="w-5 h-5" />
          </span>
          <span className="leading-tight text-left">
            <span className="block text-[12px] font-extrabold text-[#06263d]">
              {t.quick.gmail}
            </span>
            <span className="block text-[10px] font-semibold text-slate-600">
              {t.quick.sendMail}
            </span>
          </span>
        </a>

        <div className="h-px bg-sky-300/25 my-0.5" />

        {/* Demo Settings */}
        <button
          onClick={() => setSettingsOpen(true)}
          aria-label="Open Demo Settings"
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-[#0b3c5d] hover:bg-[#0369a1] border border-sky-300/35 text-white transition-all"
        >
          <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#7dd3fc]" />
          </span>
          <span className="text-[11px] font-bold text-white">
            {t.quick.editDetails}
          </span>
        </button>
      </aside>
    </>
  );
};
