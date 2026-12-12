import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { AvenueLogo } from '../components/AvenueLogo';
import { BRAND_IMAGES } from '../data/defaults';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { downloadAvenueBrochurePdf } from '../utils/brochurePdf';

export const AboutPage: React.FC = () => {
  const { lang, navigate, t } = useLanguage();
  const { siteContent } = useCms();

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl space-y-6"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">{t.about.eyebrow}</p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] text-[#F1E9DC]">
            {t.about.heading}
          </h1>
          <p className="text-lg text-[#F1E9DC]/80 leading-relaxed max-w-3xl">{t.about.lead}</p>
        </motion.div>

        {/* Full-Width Architectural Feature Image */}
        <div className="mt-14 overflow-hidden border border-white/10">
          <img
            src={BRAND_IMAGES.aerialCourtyard}
            alt="Avenue Residence aerial perimeter masterplan"
            className="w-full h-[360px] sm:h-[520px] object-cover"
          />
        </div>

        {/* Architectural Narrative */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6 text-[#F1E9DC]/80 leading-relaxed">
            <p className="text-base">{t.about.storyP1}</p>
            <p className="text-base text-[#9E988E]">{t.about.storyP2}</p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('progress')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E6C78B] transition-colors cursor-pointer"
              >
                {t.about.ctaProgress}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => downloadAvenueBrochurePdf(lang, siteContent)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#C9A15B]/50 text-[#C9A15B] text-xs uppercase tracking-[0.2em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {t.about.ctaBrochure}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            <img
              src={BRAND_IMAGES.twilightFacade}
              alt="Curved white balconies"
              className="w-full h-72 object-cover border border-white/10"
            />
            <img
              src={BRAND_IMAGES.podiumColonnade}
              alt="Curved glazed entrance podium"
              className="w-full h-72 object-cover border border-white/10 mt-8"
            />
          </div>
        </div>

        {/* 4 Brand Values */}
        <div className="mt-24 pt-16 border-t border-white/10">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F1E9DC] mb-10">
            {t.about.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.about.values.map((val, idx) => (
              <div
                key={val.title}
                className="bg-[#111111] border border-white/10 p-7 space-y-4"
              >
                <span className="font-mono text-xs text-[#C9A15B]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-2xl text-[#F1E9DC]">{val.title}</h3>
                <p className="text-sm text-[#9E988E] leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emblem & Logo Philosophy */}
        <div className="mt-20 bg-[#111111] border border-[#C9A15B]/25 p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <AvenueLogo variant="full" slogan={t.brandSlogan.toUpperCase()} />
          </div>
          <div className="lg:col-span-8 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
              {t.about.logoPhilosophyEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F1E9DC]">
              {t.about.logoPhilosophyTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {t.about.logoPillars.map((p) => (
                <div key={p.title} className="border-t border-[#C9A15B]/25 pt-4 space-y-2">
                  <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#C9A15B]">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#F1E9DC]/75 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
