import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { BLOGS_DATA, type BlogPost } from '../data/blogsData';
import { useLanguage } from '../context/LanguageContext';

interface BlogsPageProps {
  onBack: () => void;
  onSelectPost: (id: string) => void;
}

export const BlogsPage: React.FC<BlogsPageProps> = ({
  onBack,
  onSelectPost,
}) => {
  const { t } = useLanguage();
  return (
    <div className="pt-20 sm:pt-28 pb-20 bg-[#f0f7fb] min-h-screen">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0369a1] hover:text-[#0b3c5d] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.common.backHome}
        </button>

        <div className="mb-10 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0284c7]">
            <BookOpen className="w-3.5 h-3.5" />
            Road-Trip Notes &amp; Tips
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0b2540]">
            Local Guides for Driving Out of Coimbatore
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOGS_DATA.map((post) => (
            <button
              key={post.id}
              onClick={() => onSelectPost(post.id)}
              className="text-left ocean-card rounded-[24px] p-6 hover:shadow-lg hover:border-[#0284c7] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-sky-50 text-[#0369a1] border border-sky-200">
                    {post.category}
                  </span>
                  <span className="text-slate-400 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold font-display text-[#0b2540] group-hover:text-[#0284c7] transition-colors mb-2 leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <div className="pt-4 mt-5 border-t border-sky-100 flex items-center justify-between text-xs font-bold text-[#0369a1]">
                <span className="text-slate-500 font-medium">
                  {post.author} · {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

interface BlogDetailPageProps {
  post: BlogPost;
  onBack: () => void;
  onSelectDestination: (id: string) => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({
  post,
  onBack,
  onSelectDestination,
}) => {
  const { t } = useLanguage();
  return (
    <div className="pt-20 sm:pt-28 pb-20 bg-[#f0f7fb] min-h-screen">
      <div className="max-w-3xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0369a1] hover:text-[#0b3c5d]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.common.backGuides}
        </button>

        <article className="ocean-card rounded-[24px] p-6 sm:p-10 space-y-6">
          <div className="space-y-3 border-b border-sky-100 pb-6">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-50 text-[#0369a1] border border-sky-200 text-xs font-bold">
              {post.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-[#0b2540] leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="font-semibold text-[#0b2540]">
                {post.author} ({post.authorRole})
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>
          </div>

          <div className="space-y-7">
            {post.content.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl font-extrabold font-display text-[#0b2540]">
                  {sec.sectionTitle}
                </h2>
                {sec.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base text-slate-600 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {sec.bulletPoints && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                    {sec.bulletPoints.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.highlightQuote && (
                  <blockquote className="p-4 rounded-2xl bg-[#f0f9ff] border-l-4 border-[#0284c7] text-sm font-medium text-[#0b3c5d] italic">
                    “{sec.highlightQuote}”
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {post.relatedDestinationId && (
            <div className="pt-6 border-t border-sky-100">
              <button
                onClick={() => onSelectDestination(post.relatedDestinationId!)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0b3c5d] hover:bg-[#0284c7] text-white font-extrabold text-sm transition-colors"
              >
                <span>See Matching Trip Plan &amp; Flat Fares</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
