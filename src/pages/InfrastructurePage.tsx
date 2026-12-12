import React, { useState } from 'react';
import {
  Car,
  Compass,
  Dumbbell,
  KeyRound,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Trees,
  Waves,
} from 'lucide-react';
import { AMENITIES_DATA } from '../data/defaults';
import { useLanguage } from '../context/LanguageContext';
import { pickLang } from '../types/cms';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass,
  KeyRound,
  Waves,
  Dumbbell,
  Sparkles,
  Trees,
  ShieldCheck,
  Car,
};

export const InfrastructurePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(AMENITIES_DATA[0].id);

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
            {t.infrastructure.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">
            {t.infrastructure.heading}
          </h1>
          <p className="text-base text-[#9E988E] leading-relaxed">{t.infrastructure.subtitle}</p>
        </div>

        {/* Asymmetric Editorial Infrastructure Layout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {AMENITIES_DATA.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Sparkles;
            const expanded = expandedId === item.id;
            const spanClass =
              idx === 0 || idx === 5
                ? 'lg:col-span-7'
                : idx === 1 || idx === 4
                ? 'lg:col-span-5'
                : idx === 2 || idx === 7
                ? 'lg:col-span-5'
                : 'lg:col-span-7';

            return (
              <article
                key={item.id}
                className={`${spanClass} group bg-[#111111] border border-white/10 hover:border-[#C9A15B]/45 transition-colors flex flex-col overflow-hidden`}
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={pickLang(item, 'title', lang)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent" />
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2.5 bg-[#080808]/85 border border-[#C9A15B]/30 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#C9A15B]">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{pickLang(item, 'metric', lang)}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#C9A15B]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h2 className="font-serif text-3xl text-[#F1E9DC]">
                        {pickLang(item, 'title', lang)}
                      </h2>
                    </div>
                    <p className="text-sm text-[#F1E9DC]/80 leading-relaxed">
                      {pickLang(item, 'short', lang)}
                    </p>
                    {expanded && (
                      <p className="pt-3 border-t border-white/10 text-sm text-[#9E988E] leading-relaxed">
                        {pickLang(item, 'detail', lang)}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : item.id)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C9A15B] hover:text-[#E6C78B] cursor-pointer self-start"
                  >
                    {expanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    {expanded ? t.infrastructure.collapseDetails : t.infrastructure.expandDetails}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
