import React, { useEffect, useRef, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';
import type { PageView } from './Navbar';

interface FloatingContactBarProps {
  currentPage: PageView;
  onOpenBooking?: () => void;
}

/** Recognizable WhatsApp logo SVG */
const WhatsAppLogo: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.18-3.46-8.42ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.51-5.26C2.17 6.46 6.61 2.02 12.06 2.02c2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

/** Recognizable Gmail 'M' logo SVG */
const GmailLogo: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#EA4335"
      d="M22 6.2V18a2 2 0 0 1-2 2h-2.4V10.6L12 14.8 6.4 10.6V20H4a2 2 0 0 1-2-2V6.2c0-1.48 1.69-2.32 2.88-1.43L12 10.12l7.12-5.35C20.31 3.88 22 4.72 22 6.2Z"
    />
    <path fill="#4285F4" d="M2 6.2V18a2 2 0 0 0 2 2h2.4V10.6L2 7.3Z" />
    <path fill="#34A853" d="M22 6.2V18a2 2 0 0 1-2 2h-2.4V10.6L22 7.3Z" />
    <path
      fill="#FBBC05"
      d="M17.6 10.6 12 14.8 6.4 10.6 4.88 4.77 12 10.12l7.12-5.35Z"
    />
  </svg>
);

/**
 * Compact expandable Quick Contact popup:
 * - Hidden on the first page (Home hero), because the hero already has Call, WhatsApp & Email.
 * - Shown as a small unobtrusive button on scrolled sections & all other pages.
 * - Clicking it expands cleanly into Phone Call, WhatsApp, and Gmail.
 */
export const FloatingContactBar: React.FC<FloatingContactBarProps> = ({
  currentPage,
}) => {
  const { config, phoneDisplay, telHref, whatsAppHref, mailtoHref } =
    useSiteConfig();
  const { lang, t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position so the popup stays hidden on the first hero screen
  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Collapse popup automatically whenever page changes
  useEffect(() => {
    setIsOpen(false);
  }, [currentPage]);

  // Collapse popup when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const shouldShow = currentPage !== 'home' || pastHero;
  if (!shouldShow) return null;

  const emailLink = mailtoHref(
    `Cab Inquiry — ${config.brandName} ${config.brandHighlight}`,
    `Hello ${config.brandName} ${config.brandHighlight},\n\nI would like to book a cab.\n\nPickup:\nDestination:\nDate & Time:\n`
  );

  const buttonLabel = lang === 'ta' ? 'தொடர்பு' : 'Contact';

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-4 sm:right-5 z-40 flex flex-col items-end gap-2.5"
    >
      {/* Expanded Popup Card */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.quick.header}
          className="w-[216px] rounded-2xl bg-[#06263d] border border-sky-300/45 shadow-2xl shadow-[#041827]/60 p-2.5 space-y-2 animate-modal-in"
        >
          <div className="flex items-center justify-between px-1 pb-1.5 border-b border-sky-300/25">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#7dd3fc]">
              {t.quick.header}
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close contact menu"
              className="p-1 rounded-lg text-sky-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Direct Normal Phone Call */}
          <a
            href={telHref}
            onClick={() => setIsOpen(false)}
            aria-label={`Call ${phoneDisplay}`}
            className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl bg-white hover:bg-sky-50 text-[#06263d] shadow-sm transition-all active:scale-[0.98]"
          >
            <span className="w-9 h-9 rounded-lg bg-[#0284c7] text-white flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <span className="leading-tight text-left whitespace-nowrap">
              <span className="block text-[12px] font-extrabold text-[#06263d]">
                {t.quick.callNow}
              </span>
              <span className="block text-[11px] font-bold text-[#0369a1] tabular-nums">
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
            onClick={() => setIsOpen(false)}
            aria-label="Chat on WhatsApp"
            className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all active:scale-[0.98]"
          >
            <span className="w-9 h-9 rounded-lg bg-white text-emerald-600 flex items-center justify-center shrink-0">
              <WhatsAppLogo className="w-5 h-5" />
            </span>
            <span className="leading-tight text-left whitespace-nowrap">
              <span className="block text-[12px] font-extrabold text-white">
                {t.quick.whatsapp}
              </span>
              <span className="block text-[10px] font-medium text-emerald-100">
                {t.quick.chat247}
              </span>
            </span>
          </a>

          {/* Direct Gmail Compose */}
          <a
            href={emailLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            aria-label="Send email via Gmail"
            className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl bg-white hover:bg-sky-50 text-[#06263d] shadow-sm transition-all active:scale-[0.98]"
          >
            <span className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              <GmailLogo className="w-5 h-5" />
            </span>
            <span className="leading-tight text-left whitespace-nowrap">
              <span className="block text-[12px] font-extrabold text-[#06263d]">
                {t.quick.gmail}
              </span>
              <span className="block text-[10px] font-semibold text-slate-600">
                {t.quick.sendMail}
              </span>
            </span>
          </a>
        </div>
      )}

      {/* Small unobtrusive floating popup toggle button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close quick contact' : 'Open quick contact'}
        className={`inline-flex items-center gap-2 px-4 py-3 rounded-full font-extrabold text-sm shadow-xl transition-all active:scale-95 border ${
          isOpen
            ? 'bg-white text-[#06263d] border-sky-300 shadow-[#06263d]/25'
            : 'bg-[#06263d] hover:bg-[#0284c7] text-white border-sky-300/45 shadow-[#06263d]/40'
        }`}
      >
        {isOpen ? (
          <X className="w-4 h-4 text-[#0284c7]" />
        ) : (
          <Phone className="w-4 h-4 text-[#7dd3fc]" />
        )}
        <span>{isOpen ? (lang === 'ta' ? 'மூடு' : 'Close') : buttonLabel}</span>
      </button>
    </div>
  );
};
