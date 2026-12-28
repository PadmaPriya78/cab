import React, { useEffect, useState } from 'react';
import {
  CarFront,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

export type PageView =
  | 'home'
  | 'all-destinations'
  | 'destination-detail'
  | 'blogs'
  | 'blog-detail'
  | 'policies';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, param?: string) => void;
  onOpenBooking: () => void;
}

export const BrandMark: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const { config } = useSiteConfig();
  return (
    <div className="flex items-center gap-3">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-sm shrink-0 ${dark
          ? 'bg-sky-500 text-white shadow-sky-900/40'
          : 'bg-[#0b3c5d] text-white shadow-[#0b3c5d]/20'
          }`}
      >
        <CarFront className="w-6 h-6 stroke-[2.2]" />
      </div>
      <div className="leading-none text-left">
        <div
          className={`text-xl sm:text-2xl font-extrabold font-display tracking-tight ${dark ? 'text-white' : 'text-[#06263d]'
            }`}
        >
          {config.brandName}{' '}
          <span className={dark ? 'text-[#7dd3fc]' : 'text-[#0284c7]'}>
            {config.brandHighlight}
          </span>
        </div>
        <div
          className={`text-[11px] font-bold tracking-[0.12em] uppercase mt-0.5 ${dark ? 'text-[#e0f2fe]' : 'text-slate-600'
            }`}
        >
          {config.cityLabel}
        </div>
      </div>
    </div>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking,
}) => {
  const {
    config,
    phoneDisplay,
    telHref,
    mailtoHref,
    whatsAppHref,
    setSettingsOpen,
  } = useSiteConfig();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageView, param?: string) => {
    setMenuOpen(false);
    onNavigate(page, param);
  };

  const navItems: { label: string; action: () => void; active?: boolean }[] = [
    { label: t.nav.fares, action: () => handleNav('home', '#popular-routes') },
    { label: t.nav.fleet, action: () => handleNav('home', '#fleet') },
    {
      label: t.nav.itineraries,
      action: () => handleNav('all-destinations'),
      active:
        currentPage === 'all-destinations' ||
        currentPage === 'destination-detail',
    },
    {
      label: t.nav.guides,
      action: () => handleNav('blogs'),
      active: currentPage === 'blogs' || currentPage === 'blog-detail',
    },
    { label: t.nav.faq, action: () => handleNav('home', '#faq') },
  ];

  const defaultEmailHref = mailtoHref(
    `Cab Inquiry — ${config.brandName} ${config.brandHighlight}`,
    `Hello ${config.brandName} ${config.brandHighlight} team,\n\nI would like to inquire about booking a cab in Coimbatore.\n\nPickup:\nDestination:\nDate & Time:\nVehicle Preference:\n\nThank you.`
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-sky-200 shadow-[0_8px_24px_-12px_rgba(6,38,61,0.2)]'
          : 'ocean-header border-b border-sky-300/20 shadow-sm'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[80px] gap-4">
            <button
              onClick={() => handleNav('home')}
              className="shrink-0 focus:outline-none"
              aria-label="Go to homepage"
            >
              <BrandMark dark={!scrolled} />
            </button>

            <nav className="hidden lg:flex items-center gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className={`px-4 py-2.5 rounded-xl text-[15.5px] font-bold transition-colors ${item.active
                    ? scrolled
                      ? 'text-[#0369a1] bg-sky-50 border border-sky-200'
                      : 'text-white bg-white/15 border border-white/25'
                    : scrolled
                      ? 'text-[#06263d] hover:text-[#0369a1] hover:bg-sky-50'
                      : 'text-white hover:text-[#7dd3fc] hover:bg-white/10'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              {/* Language Switcher: English / தமிழ் */}
              <div
                role="group"
                aria-label="Language switcher"
                className={`inline-flex items-center p-0.5 rounded-xl border text-xs font-extrabold ${
                  scrolled
                    ? 'border-sky-200 bg-[#f0f7fb]'
                    : 'border-sky-300/45 bg-[#06263d]/85'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all ${
                    lang === 'en'
                      ? scrolled
                        ? 'bg-[#06263d] text-white shadow-sm'
                        : 'bg-white text-[#06263d] shadow-sm'
                      : scrolled
                      ? 'text-[#06263d] hover:bg-sky-100'
                      : 'text-[#e0f2fe] hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ta')}
                  className={`px-2.5 py-1.5 rounded-lg transition-all ${
                    lang === 'ta'
                      ? scrolled
                        ? 'bg-[#06263d] text-white shadow-sm'
                        : 'bg-white text-[#06263d] shadow-sm'
                      : scrolled
                      ? 'text-[#06263d] hover:bg-sky-100'
                      : 'text-[#e0f2fe] hover:text-white'
                  }`}
                >
                  தமிழ்
                </button>
              </div>

              <a
                href={defaultEmailHref}
                target="_blank"
                rel="noopener noreferrer"
                title={`Email via Gmail: ${config.email}`}
                className={`hidden xl:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[15px] font-bold border transition-all ${scrolled
                  ? 'border-sky-200 bg-sky-50 text-[#06263d] hover:bg-sky-100'
                  : 'border-sky-300/45 bg-[#06263d]/75 text-white hover:bg-[#0369a1]'
                  }`}
                aria-label="Send email via Gmail"
              >
                <Mail className="w-4 h-4 text-[#7dd3fc] shrink-0" />
                <span>{t.nav.gmail}</span>
              </a>

              {/* Direct normal phone call link */}
              <a
                href={telHref}
                className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[15px] font-extrabold border transition-all tabular-nums ${
                  scrolled
                    ? 'border-sky-300 bg-sky-50 text-[#06263d] hover:bg-sky-100'
                    : 'border-sky-300/50 bg-[#06263d]/85 text-white hover:bg-[#0369a1]'
                }`}
              >
                <Phone className="w-4 h-4 text-[#7dd3fc] shrink-0" />
                <span>{phoneDisplay}</span>
              </a>

              <button
                onClick={onOpenBooking}
                className={`hidden md:inline-flex items-center px-4 py-2.5 rounded-xl font-extrabold text-[14.5px] shadow-sm transition-all active:scale-[0.98] whitespace-nowrap ${
                  scrolled
                    ? 'bg-[#06263d] hover:bg-[#0284c7] text-white'
                    : 'bg-white hover:bg-sky-50 text-[#06263d]'
                }`}
              >
                {t.nav.bookCab}
              </button>

              <button
                onClick={() => setMenuOpen(true)}
                className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border transition-colors ${scrolled
                  ? 'border-sky-200 bg-sky-50 text-[#06263d] hover:bg-sky-100'
                  : 'border-sky-300/40 bg-[#06263d]/70 text-white hover:bg-[#0369a1]'
                  }`}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#06263d]/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative ml-auto h-full w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-sky-100">
                <BrandMark />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-xl bg-sky-50 text-[#06263d] hover:bg-sky-100"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="my-4 p-3.5 rounded-2xl bg-[#f0f9ff] border border-sky-200 text-xs text-[#06263d] leading-relaxed">
                <strong>{t.nav.fixedBannerTitle}</strong> {t.nav.fixedBannerDesc}
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-sky-50 border border-sky-200 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#06263d]">
                  <Globe className="w-4 h-4 text-[#0284c7]" />
                  Language / மொழி
                </span>
                <div className="inline-flex p-0.5 rounded-lg bg-[#dcebf4]">
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 rounded-md text-xs font-extrabold ${
                      lang === 'en' ? 'bg-[#06263d] text-white' : 'text-[#06263d]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('ta')}
                    className={`px-2.5 py-1 rounded-md text-xs font-extrabold ${
                      lang === 'ta' ? 'bg-[#06263d] text-white' : 'text-[#06263d]'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>
              </div>

              <nav className="space-y-1.5 mt-3">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className={`w-full text-left px-4 py-3.5 rounded-xl text-[15px] font-bold transition-colors ${item.active
                      ? 'bg-sky-50 text-[#0369a1] border border-sky-200'
                      : 'text-[#06263d] hover:bg-sky-50/70'
                      }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => handleNav('policies', 'cancellation')}
                  className="w-full text-left px-4 py-3.5 rounded-xl text-[15px] font-bold text-[#06263d] hover:bg-sky-50/70"
                >
                  {t.nav.policies}
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setSettingsOpen(true);
                  }}
                  className="w-full text-left px-4 py-3.5 rounded-xl text-[15px] font-bold text-slate-700 hover:bg-sky-50/70 flex items-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#0284c7]" />
                  <span>{t.nav.customize}</span>
                </button>
              </nav>
            </div>

            <div className="pt-6 border-t border-sky-100 space-y-2.5 mt-6">
              <a
                href={telHref}
                className="w-full py-3 px-4 rounded-xl bg-[#06263d] hover:bg-[#0369a1] text-white font-bold text-sm flex items-center justify-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{t.nav.call} {phoneDisplay}</span>
              </a>
              <a
                href={whatsAppHref(
                  `Hello ${config.brandName} ${config.brandHighlight}! I would like to book a cab in Coimbatore.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.nav.whatsappChat}</span>
              </a>
              <a
                href={defaultEmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-sky-50 border border-sky-200 text-[#06263d] font-bold text-sm flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#0284c7]" />
                <span className="truncate">{config.email}</span>
              </a>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-sm shadow-sm"
              >
                {t.nav.bookNowBtn}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
