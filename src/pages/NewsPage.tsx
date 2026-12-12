import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Share2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { pickLang, type NewsArticle, type NewsCategory } from '../types/cms';

export const NewsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { news } = useCms();

  const [category, setCategory] = useState<'all' | NewsCategory>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(
    () => (category === 'all' ? news : news.filter((n) => n.category === category)),
    [news, category]
  );

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (selectedArticle) {
    return (
      <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
        <article className="max-w-4xl mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C9A15B] hover:text-[#E6C78B] cursor-pointer mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.news.backToNews}
          </button>

          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A15B]">
            {t.news.categories[selectedArticle.category]} · {selectedArticle.publishedLabel} ·{' '}
            {selectedArticle.author}
          </p>

          <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#F1E9DC]">
            {pickLang(selectedArticle, 'title', lang)}
          </h1>

          <div className="mt-8 overflow-hidden border border-white/10">
            <img
              src={selectedArticle.coverImage}
              alt={pickLang(selectedArticle, 'title', lang)}
              className="w-full h-[320px] sm:h-[460px] object-cover"
            />
          </div>

          <div className="mt-10 space-y-5 text-base text-[#F1E9DC]/85 leading-relaxed whitespace-pre-line">
            {pickLang(selectedArticle, 'body', lang)}
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#9E988E] hover:text-[#F1E9DC] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.news.backToNews}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C9A15B]/50 text-[#C9A15B] text-xs uppercase tracking-[0.18em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? t.news.copied : t.news.shareLink}
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">{t.news.eyebrow}</p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">{t.news.heading}</h1>
          <p className="text-base text-[#9E988E] leading-relaxed">{t.news.subtitle}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          {(['all', 'project', 'architecture', 'investment', 'events', 'announcements'] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#C9A15B] text-[#080808] font-semibold'
                    : 'text-[#F1E9DC]/75 hover:text-[#C9A15B]'
                }`}
              >
                {cat === 'all' ? t.news.all : t.news.categories[cat]}
              </button>
            )
          )}
        </div>

        {/* Editorial News Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((art) => (
            <article
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="group bg-[#111111] border border-white/10 hover:border-[#C9A15B]/50 transition-colors cursor-pointer flex flex-col"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={art.coverImage}
                  alt={pickLang(art, 'title', lang)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A15B]">
                    {t.news.categories[art.category]} · {art.publishedLabel}
                  </p>
                  <h2 className="font-serif text-2xl text-[#F1E9DC] group-hover:text-[#C9A15B] transition-colors leading-snug">
                    {pickLang(art, 'title', lang)}
                  </h2>
                  <p className="text-sm text-[#9E988E] leading-relaxed line-clamp-3">
                    {pickLang(art, 'summary', lang)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C9A15B]">
                  {t.news.readArticle}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
