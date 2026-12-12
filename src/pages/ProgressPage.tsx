import React from 'react';
import { CheckCircle2, Clock, Hammer, Info } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { pickLang } from '../types/cms';

export const ProgressPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { progress } = useCms();

  const sorted = [...progress].sort((a, b) => a.sortOrder - b.sortOrder);
  const overall =
    sorted.length > 0
      ? Math.round(sorted.reduce((sum, item) => sum + item.completionPercent, 0) / sorted.length)
      : 0;

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
              {t.progress.eyebrow}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">
              {t.progress.heading}
            </h1>
            <p className="text-base text-[#9E988E] leading-relaxed">{t.progress.subtitle}</p>
          </div>

          <div className="bg-[#111111] border border-[#C9A15B]/30 px-7 py-5 min-w-[240px]">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#9E988E]">
              {t.progress.overallProgress}
            </span>
            <div className="mt-1 font-serif text-5xl text-[#C9A15B] tabular-nums">{overall}%</div>
            <div className="mt-3 h-1 w-full bg-white/10">
              <div className="h-full bg-[#C9A15B]" style={{ width: `${overall}%` }} />
            </div>
          </div>
        </div>

        <div className="mt-8 bg-[#121212] border border-[#C9A15B]/25 px-5 py-3.5 flex items-start gap-3 text-xs text-[#F1E9DC]/80">
          <Info className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
          <span>{t.progress.demoNotice}</span>
        </div>

        {/* Construction Timeline */}
        <div className="mt-14 space-y-8">
          {sorted.map((ms) => {
            const StatusIcon =
              ms.status === 'completed'
                ? CheckCircle2
                : ms.status === 'in_progress'
                ? Hammer
                : Clock;

            return (
              <article
                key={ms.id}
                className="bg-[#111111] border border-white/10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div className="lg:col-span-4 h-60 lg:h-auto overflow-hidden">
                  <img
                    src={ms.imageUrl}
                    alt={pickLang(ms, 'title', lang)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-8 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="font-mono text-[#C9A15B] uppercase tracking-[0.18em]">
                        {ms.stageCode} · {ms.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#F1E9DC]/80">
                        <StatusIcon className="w-3.5 h-3.5 text-[#C9A15B]" />
                        {t.progress.statuses[ms.status]}
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl text-[#F1E9DC]">
                      {pickLang(ms, 'title', lang)}
                    </h2>
                    <p className="text-sm text-[#9E988E] leading-relaxed">
                      {pickLang(ms, 'description', lang)}
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <div className="flex justify-between text-xs tabular-nums">
                      <span className="text-[#9E988E]">{t.progress.statuses[ms.status]}</span>
                      <span className="font-mono text-[#C9A15B]">{ms.completionPercent}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10">
                      <div
                        className="h-full bg-[#C9A15B] transition-all duration-500"
                        style={{ width: `${ms.completionPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
