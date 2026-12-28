import React from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { BrandMark, type PageView } from './Navbar';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { BLOGS_DATA } from '../data/blogsData';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: PageView, param?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const {
    config,
    phoneDisplay,
    telHref,
    whatsAppHref,
    mailtoHref,
    setSettingsOpen,
  } = useSiteConfig();
  const { t } = useLanguage();

  const defaultEmailHref = mailtoHref(
    `Cab Inquiry — ${config.brandName} ${config.brandHighlight}`,
    `Hello ${config.brandName} ${config.brandHighlight},\n\nI would like to inquire about booking a cab.`
  );

  return (
    <footer className="bg-[#06263d] text-[#e0f2fe] border-t-4 border-[#0284c7] pt-16 pb-24 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <button onClick={() => onNavigate('home')} className="text-left">
              <BrandMark dark />
            </button>
            <p className="text-xs leading-relaxed text-[#e0f2fe]">
              {config.tagline}. Safe, punctual, and transparent fixed fares for
              Ooty, Kodaikanal, Adiyogi, Valparai, Munnar, Mysore &amp; South
              India.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.footer.verified}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
              {t.footer.itineraries}
            </h4>
            <ul className="space-y-2 text-xs">
              {DESTINATIONS_DATA.slice(0, 6).map((dest) => (
                <li key={dest.id}>
                  <button
                    onClick={() => onNavigate('destination-detail', dest.id)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {dest.name} Guide &amp; Fare
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  onClick={() => onNavigate('all-destinations')}
                  className="text-sky-300 font-bold hover:text-white hover:underline"
                >
                  {t.footer.viewAll10}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
              {t.footer.guidesPolicies}
            </h4>
            <ul className="space-y-2 text-xs">
              {BLOGS_DATA.map((post) => (
                <li key={post.id}>
                  <button
                    onClick={() => onNavigate('blog-detail', post.id)}
                    className="hover:text-white transition-colors text-left line-clamp-1"
                    title={post.title}
                  >
                    {post.title}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10 flex flex-wrap gap-x-3 gap-y-1">
                <button
                  onClick={() => onNavigate('policies', 'cancellation')}
                  className="text-sky-200 hover:text-white"
                >
                  {t.footer.cancellation}
                </button>
                <button
                  onClick={() => onNavigate('policies', 'privacy')}
                  className="text-sky-200 hover:text-white"
                >
                  {t.footer.privacy}
                </button>
                <button
                  onClick={() => onNavigate('policies', 'terms')}
                  className="text-sky-200 hover:text-white"
                >
                  {t.footer.terms}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
              {t.footer.directContact}
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={telHref}
                className="flex items-center gap-2.5 text-white hover:text-sky-300 font-bold tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                <span>+91 {phoneDisplay}</span>
              </a>
              <a
                href={defaultEmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sky-100 hover:text-white font-medium transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-sky-300 shrink-0" />
                <span>{config.email}</span>
              </a>
              <a
                href={whatsAppHref(
                  `Hello ${config.brandName} ${config.brandHighlight}! I would like to book a cab.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-emerald-300 hover:text-emerald-200 font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.footer.whatsapp247}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#e0f2fe] pt-1">
                <MapPin className="w-4 h-4 text-[#7dd3fc] shrink-0 mt-0.5" />
                <span>{config.address}</span>
              </div>
            </div>

            <button
              onClick={() => setSettingsOpen(true)}
              className="mt-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-sky-300/30 text-white text-xs font-bold transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-300" />
              <span>{t.footer.customizeBtn}</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#bae6fd]">
          <div>
            © {new Date().getFullYear()} {config.brandName}{' '}
            {config.brandHighlight}. Demo build — edit{' '}
            <code className="text-white font-semibold">src/config/siteConfig.ts</code> or
            use the button above to change contact details anytime.
          </div>
          <div className="text-white font-semibold">{config.hoursLabel}</div>
        </div>
      </div>
    </footer>
  );
};
