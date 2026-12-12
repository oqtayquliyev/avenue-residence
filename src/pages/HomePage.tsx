import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Download,
  Plus,
  Minus,
} from 'lucide-react';
import { Hero3DScene } from '../components/Hero3DScene';
import { AvenueLogo } from '../components/AvenueLogo';
import { VirtualTourViewer } from '../components/VirtualTourViewer';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { AMENITIES_DATA, BRAND_IMAGES, FAQ_ITEMS } from '../data/defaults';
import { pickLang } from '../types/cms';
import { downloadAvenueBrochurePdf } from '../utils/brochurePdf';

export const HomePage: React.FC = () => {
  const { lang, navigate, t } = useLanguage();
  const { apartments, siteContent } = useCms();
  const [activeAmenityId, setActiveAmenityId] = useState(AMENITIES_DATA[0].id);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const featuredUnits = apartments.filter((a) => a.featured).slice(0, 3);
  const activeAmenity = AMENITIES_DATA.find((a) => a.id === activeAmenityId) || AMENITIES_DATA[0];

  return (
    <div className="bg-[#080808] text-[#F1E9DC]">
      {/* 1. FULL-VIEWPORT CINEMATIC 3D ARCHITECTURAL HERO */}
      <section className="relative min-h-screen w-full flex items-center overflow-hidden">
        <Hero3DScene />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-28 pb-24 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl pointer-events-auto"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-[#C9A15B]" />
              <span className="font-display-track text-xs tracking-[0.34em] text-[#C9A15B]">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] leading-[0.98] tracking-tight text-[#F1E9DC]">
              {pickLang(siteContent, 'heroTitle', lang)}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#F1E9DC]/80 leading-relaxed max-w-xl font-light">
              {pickLang(siteContent, 'heroSubtitle', lang)}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('apartments')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E6C78B] transition-colors cursor-pointer"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-3 px-7 py-4 border border-[#F1E9DC]/30 text-[#F1E9DC] text-xs uppercase tracking-[0.2em] hover:border-[#C9A15B] hover:text-[#C9A15B] transition-colors bg-[#080808]/60 cursor-pointer"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Subtle Architectural Scroll Indicator */}
        <a
          href="#about-section"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#F1E9DC]/65 hover:text-[#C9A15B] transition-colors"
        >
          <span>{t.hero.scrollLabel}</span>
          <ChevronDown className="w-4 h-4 text-[#C9A15B]" />
        </a>
      </section>

      {/* 2. ABOUT THE PROJECT — ASYMMETRIC EDITORIAL SECTION */}
      <section id="about-section" className="py-24 lg:py-36 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 space-y-6"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
                {t.about.eyebrow}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#F1E9DC]">
                {t.about.heading}
              </h2>
              <p className="text-base text-[#F1E9DC]/80 leading-relaxed">{t.about.lead}</p>
              <p className="text-sm text-[#9E988E] leading-relaxed">{t.about.storyP1}</p>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.2em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
                >
                  {t.hero.ctaSecondary}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => downloadAvenueBrochurePdf(lang, siteContent)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/15 text-[#F1E9DC]/85 text-xs uppercase tracking-[0.2em] hover:border-[#C9A15B]/60 hover:text-[#C9A15B] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.about.ctaBrochure}
                </button>
              </div>
            </motion.div>

            {/* Asymmetric Architectural Photography Composition */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6"
            >
              <div className="col-span-12 overflow-hidden border border-white/10">
                <img
                  src={BRAND_IMAGES.twilightFacade}
                  alt="Avenue Residence curved balconies and facade at twilight"
                  className="w-full h-[320px] sm:h-[420px] object-cover hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <div className="col-span-12 sm:col-span-7 overflow-hidden border border-white/10">
                <img
                  src={BRAND_IMAGES.podiumColonnade}
                  alt="Avenue Residence curved glass podium and colonnade"
                  className="w-full h-56 sm:h-64 object-cover hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <div className="col-span-12 sm:col-span-5 overflow-hidden border border-white/10">
                <img
                  src={BRAND_IMAGES.aerialCourtyard}
                  alt="Avenue Residence aerial masterplan and central park"
                  className="w-full h-56 sm:h-64 object-cover hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>

          {/* 4 Core Brand Values */}
          <div className="mt-20 pt-14 border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {t.about.values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="space-y-3 border-t border-[#C9A15B]/35 pt-6"
                >
                  <span className="font-mono text-xs text-[#C9A15B]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-2xl text-[#F1E9DC]">{val.title}</h3>
                  <p className="text-sm text-[#9E988E] leading-relaxed">{val.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Logo Philosophy Strip (from PDF 1) */}
          <div className="mt-20 bg-[#111111] border border-[#C9A15B]/20 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <AvenueLogo variant="full" slogan={t.brandSlogan.toUpperCase()} />
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
                  {t.about.logoPhilosophyEyebrow}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[#F1E9DC]">
                  {t.about.logoPhilosophyTitle}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.about.logoPillars.map((pillar) => (
                  <div key={pillar.title} className="space-y-1.5">
                    <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[#C9A15B]">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#F1E9DC]/75 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE INFRASTRUCTURE SHOWCASE (8 OFFICIAL AMENITIES) */}
      <section className="py-24 lg:py-32 bg-[#0D0D0D] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
                {t.infrastructure.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#F1E9DC]">
                {t.infrastructure.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('infrastructure')}
              className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#C9A15B] hover:text-[#E6C78B] transition-colors cursor-pointer self-start lg:self-auto"
            >
              {t.infrastructure.exploreAll}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Interactive List */}
            <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
              {AMENITIES_DATA.map((item, idx) => {
                const selected = item.id === activeAmenity.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveAmenityId(item.id)}
                    onClick={() => setActiveAmenityId(item.id)}
                    className={`w-full py-4 px-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                      selected ? 'bg-[#151515]' : 'hover:bg-[#111111]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          selected ? 'text-[#C9A15B]' : 'text-[#9E988E]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-serif text-xl sm:text-2xl truncate ${
                          selected ? 'text-[#C9A15B]' : 'text-[#F1E9DC]'
                        }`}
                      >
                        {pickLang(item, 'title', lang)}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#9E988E] hidden sm:inline shrink-0">
                      {pickLang(item, 'metric', lang)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Editorial Visual Stage */}
            <div className="lg:col-span-7 space-y-6">
              <div className="relative overflow-hidden border border-[#C9A15B]/25 bg-[#151515]">
                <img
                  key={activeAmenity.id}
                  src={activeAmenity.image}
                  alt={pickLang(activeAmenity, 'title', lang)}
                  className="w-full h-[360px] sm:h-[460px] object-cover transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A15B]">
                    {pickLang(activeAmenity, 'metric', lang)}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#F1E9DC]">
                    {pickLang(activeAmenity, 'title', lang)}
                  </h3>
                  <p className="mt-3 text-sm text-[#F1E9DC]/80 max-w-xl leading-relaxed">
                    {pickLang(activeAmenity, 'detail', lang)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED RESIDENCES PREVIEW */}
      <section className="py-24 lg:py-32 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
                {t.apartments.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#F1E9DC]">
                {t.apartments.heading}
              </h2>
              <p className="mt-3 text-xs text-[#9E988E] max-w-2xl">{t.apartments.demoBanner}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('apartments')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.2em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer self-start lg:self-auto"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredUnits.map((apt) => (
              <div
                key={apt.id}
                onClick={() => navigate('apartments')}
                className="group bg-[#111111] border border-white/10 hover:border-[#C9A15B]/45 transition-colors cursor-pointer flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={apt.imageUrl || BRAND_IMAGES.luxuryInterior}
                    alt={pickLang(apt, 'title', lang)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] text-[#C9A15B] bg-[#080808]/85 px-2.5 py-1">
                    {apt.code}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#9E988E]">
                      {t.apartments.categories[apt.category]} · {apt.tower} ·{' '}
                      {t.apartments.statuses[apt.status]}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#F1E9DC] group-hover:text-[#C9A15B] transition-colors">
                      {pickLang(apt, 'title', lang)}
                    </h3>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-sm tabular-nums">
                    <span className="text-[#F1E9DC]/85">
                      {apt.rooms} {t.apartments.roomsUnit} · {apt.areaSqm} m² · {apt.floor}/
                      {apt.totalFloors}
                    </span>
                    <span className="text-[#C9A15B] font-medium">
                      {apt.priceAzn.toLocaleString('en-US')} AZN
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 360° PANORAMIC PREVIEW */}
      <VirtualTourViewer />

      {/* 6. INVESTMENT & PROGRESS EDITORIAL BAND */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#121212] border border-[#C9A15B]/25 p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
                {t.investment.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#F1E9DC]">
                {t.investment.heading}
              </h2>
              <p className="text-sm text-[#9E988E] leading-relaxed">{t.investment.subtitle}</p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => navigate('investment')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E6C78B] transition-colors cursor-pointer"
              >
                {t.nav.investment}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[#121212] border border-white/10 p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
                {t.progress.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#F1E9DC]">
                {t.progress.heading}
              </h2>
              <p className="text-sm text-[#9E988E] leading-relaxed">{t.progress.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('progress')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.2em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
              >
                {t.about.ctaProgress}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('location')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/20 text-[#F1E9DC] text-xs uppercase tracking-[0.2em] hover:border-[#C9A15B] hover:text-[#C9A15B] transition-colors cursor-pointer"
              >
                {t.nav.location}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EXPANDABLE FAQ SECTION */}
      <section className="py-24 lg:py-28 bg-[#0C0C0C] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">{t.faq.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#F1E9DC]">
              {t.faq.heading}
            </h2>
            <p className="mt-3 text-sm text-[#9E988E]">{t.faq.subtitle}</p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#F1E9DC]">
                      {pickLang(item, 'q', lang)}
                    </span>
                    <span className="text-[#C9A15B] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-4 text-sm text-[#9E988E] leading-relaxed pr-8">
                      {pickLang(item, 'a', lang)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
