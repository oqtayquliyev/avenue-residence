import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { pickLang, type GalleryCategory } from '../types/cms';

export const GalleryPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { gallery } = useCms();

  const [category, setCategory] = useState<'all' | GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const items = useMemo(
    () => (category === 'all' ? gallery : gallery.filter((g) => g.category === category)),
    [gallery, category]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % items.length));
        setZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, items.length]);

  const categories: Array<'all' | GalleryCategory> = [
    'all',
    'exterior',
    'details',
    'territory',
    'landscape',
    'interior',
    'aerial',
  ];

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
            {t.gallery.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">{t.gallery.heading}</h1>
          <p className="text-base text-[#9E988E] leading-relaxed">{t.gallery.subtitle}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#C9A15B] text-[#080808] font-semibold'
                  : 'text-[#F1E9DC]/75 hover:text-[#C9A15B]'
              }`}
            >
              {cat === 'all' ? t.gallery.all : t.gallery.categories[cat]}
            </button>
          ))}
        </div>

        {/* Horizontal Architectural Reel Strip */}
        <div className="mt-8 flex gap-4 overflow-x-auto pb-4 snap-x">
          {items.map((item, idx) => (
            <button
              key={`reel-${item.id}`}
              type="button"
              onClick={() => {
                setLightboxIndex(idx);
                setZoomed(false);
              }}
              className="snap-start shrink-0 w-72 sm:w-96 group relative overflow-hidden border border-white/10 hover:border-[#C9A15B]/60 cursor-pointer text-left"
            >
              <img
                src={item.imageUrl}
                alt={pickLang(item, 'title', lang)}
                className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A15B]">
                  {t.gallery.categories[item.category]}
                </span>
                <p className="font-serif text-lg text-[#F1E9DC] truncate">
                  {pickLang(item, 'title', lang)}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
          {items.map((item, idx) => {
            const span = item.aspect === 'wide' ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <figure
                key={item.id}
                onClick={() => {
                  setLightboxIndex(idx);
                  setZoomed(false);
                }}
                className={`${span} group relative overflow-hidden border border-white/10 hover:border-[#C9A15B]/50 cursor-pointer bg-[#111111]`}
              >
                <img
                  src={item.imageUrl}
                  alt={pickLang(item, 'title', lang)}
                  className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A15B]">
                    {t.gallery.categories[item.category]}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#F1E9DC]">
                    {pickLang(item, 'title', lang)}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#F1E9DC]/75 max-w-xl">
                    {pickLang(item, 'caption', lang)}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox with Zoom */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8"
          onClick={() => {
            setLightboxIndex(null);
            setZoomed(false);
          }}
        >
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A15B]">
                {t.gallery.categories[activeItem.category]} · {lightboxIndex + 1}/{items.length}
              </p>
              <h3 className="font-serif text-2xl text-[#F1E9DC]">
                {pickLang(activeItem, 'title', lang)}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="p-2.5 border border-white/20 text-[#F1E9DC] hover:border-[#C9A15B] hover:text-[#C9A15B] cursor-pointer"
                aria-label={zoomed ? t.gallery.zoomOut : t.gallery.zoomIn}
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  setZoomed(false);
                }}
                className="p-2.5 border border-white/20 text-[#F1E9DC] hover:border-[#C9A15B] hover:text-[#C9A15B] cursor-pointer"
                aria-label={t.gallery.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center overflow-auto my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
                setZoomed(false);
              }}
              className="absolute left-2 sm:left-4 z-10 p-3 bg-[#080808]/85 border border-[#C9A15B]/35 text-[#F1E9DC] hover:text-[#C9A15B] cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activeItem.imageUrl}
              alt={pickLang(activeItem, 'title', lang)}
              onClick={() => setZoomed((z) => !z)}
              className={`transition-transform duration-300 cursor-zoom-in ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'max-h-[75vh] max-w-[88vw] object-contain'
              }`}
            />

            <button
              type="button"
              onClick={() => {
                setLightboxIndex((lightboxIndex + 1) % items.length);
                setZoomed(false);
              }}
              className="absolute right-2 sm:right-4 z-10 p-3 bg-[#080808]/85 border border-[#C9A15B]/35 text-[#F1E9DC] hover:text-[#C9A15B] cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-sm text-[#9E988E] max-w-2xl mx-auto">
            {pickLang(activeItem, 'caption', lang)}
          </p>
        </div>
      )}
    </div>
  );
};
