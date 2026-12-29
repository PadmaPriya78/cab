import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  Mail,
  MessageCircle,
  Mountain,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FAQ_ITEMS, SERVICE_STANDARDS } from '../data/taxiData';
import { BLOGS_DATA } from '../data/blogsData';
import { useSiteConfig } from '../context/ConfigContext';
import { useLanguage } from '../context/LanguageContext';

interface StandardsAndFaqProps {
  onViewBlogs: () => void;
  onViewBlogDetail: (id: string) => void;
  onOpenBooking: () => void;
}

const STANDARD_ICONS = [ShieldCheck, Sparkles, Mountain, Clock];

export const StandardsAndFaq: React.FC<StandardsAndFaqProps> = ({
  onViewBlogs,
  onViewBlogDetail,
  onOpenBooking,
}) => {
  const { config, phoneDisplay, telHref, whatsAppHref, mailtoHref } =
    useSiteConfig();
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section
        id="reviews"
        className="py-12 sm:py-22 bg-white border-y border-sky-200/70"
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
              {t.standards.why} {config.brandName} {config.brandHighlight}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0b2540]">
              {t.standards.heading}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {t.standards.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_STANDARDS.map((item, idx) => {
              const Icon = STANDARD_ICONS[idx % STANDARD_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#f0f7fb] border border-sky-200/80 hover:border-[#0284c7] hover:bg-white hover:shadow-md transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0b3c5d] text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold font-display text-[#0b2540]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Travel Guides Preview */}
      <section className="py-16 sm:py-20 bg-[#f0f7fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
                <BookOpen className="w-3.5 h-3.5" />
                {t.standards.guidesTag}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#0b2540]">
                {t.standards.guidesHeading}
              </h2>
            </div>
            <button
              onClick={onViewBlogs}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369a1] hover:text-[#0b3c5d]"
            >
              <span>{t.standards.readAll} {BLOGS_DATA.length} {t.standards.articles}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {BLOGS_DATA.map((post) => (
              <button
                key={post.id}
                onClick={() => onViewBlogDetail(post.id)}
                className="text-left p-5 rounded-2xl bg-white border border-sky-200/80 hover:border-[#0284c7] hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0369a1] border border-sky-200">
                      {post.category}
                    </span>
                    <span className="text-slate-600 font-medium">{post.readTime}</span>
                  </div>
                  <h3 className="text-sm font-extrabold font-display text-[#0b2540] group-hover:text-[#0284c7] transition-colors leading-snug mb-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-sky-100 flex items-center justify-between text-xs font-bold text-[#0369a1]">
                  <span>{t.standards.readGuide}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="py-16 sm:py-22 bg-white border-t border-sky-200/70"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
              {t.standards.helpdesk}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#0b2540]">
              {t.standards.faqHeading}
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-all ${isOpen
                    ? 'border-[#0284c7] bg-[#f0f9ff] shadow-sm'
                    : 'border-sky-200/80 bg-white hover:border-sky-300'
                    }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0b2540]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0369a1] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Direct Contact CTA Band */}
      <section className="py-14 sm:py-20 ocean-header text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.16em] text-sky-300">
            {t.standards.ctaTag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight">
            {t.standards.ctaHeadingPrefix} {config.brandName}{' '}
            {config.brandHighlight} {t.standards.ctaHeadingSuffix}
          </h2>
          <p className="text-[#e0f2fe] text-sm sm:text-base max-w-2xl mx-auto font-medium">
            {t.standards.ctaDesc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={telHref}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white hover:bg-sky-50 text-[#0b3c5d] font-extrabold text-sm shadow-lg tabular-nums transition-all"
            >
              <Phone className="w-4 h-4 text-[#0284c7]" />
              <span>{t.hero.callBtn} {phoneDisplay}</span>
            </a>
            <a
              href={whatsAppHref(
                `Hello ${config.brandName} ${config.brandHighlight}! I need a cab in Coimbatore.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.standards.whatsappDispatch}</span>
            </a>
            <a
              href={mailtoHref(
                `Cab Inquiry — ${config.brandName} ${config.brandHighlight}`,
                `Hello,\n\nI would like to inquire about booking a cab.\n\nPickup:\nDestination:\nDate & Time:\nVehicle:\n`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 rounded-2xl bg-[#0369a1] hover:bg-[#0284c7] text-white border border-sky-300/50 font-bold text-sm transition-all max-w-full"
            >
              <Mail className="w-4 h-4 text-sky-200 shrink-0" />
              <span className="truncate">{config.email}</span>
            </a>
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0284c7] hover:bg-sky-500 text-white font-extrabold text-sm transition-all"
            >
              <span>{t.standards.requestQuote}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
