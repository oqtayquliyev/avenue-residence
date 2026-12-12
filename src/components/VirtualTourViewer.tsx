import React, { useRef, useState } from 'react';
import { Compass, MoveHorizontal, RotateCcw } from 'lucide-react';
import { BRAND_IMAGES } from '../data/defaults';
import { useLanguage } from '../context/LanguageContext';

type SceneKey = 'suite' | 'podium' | 'courtyard' | 'spa';

export const VirtualTourViewer: React.FC = () => {
  const { t } = useLanguage();
  const [scene, setScene] = useState<SceneKey>('suite');
  const [panPercent, setPanPercent] = useState(50);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startPanRef = useRef(50);

  const scenes: Array<{ key: SceneKey; label: string; image: string }> = [
    { key: 'suite', label: t.virtualTour.scenes.suite, image: BRAND_IMAGES.panoramicSuite },
    { key: 'podium', label: t.virtualTour.scenes.podium, image: BRAND_IMAGES.podiumColonnade },
    { key: 'courtyard', label: t.virtualTour.scenes.courtyard, image: BRAND_IMAGES.aerialCourtyard },
    { key: 'spa', label: t.virtualTour.scenes.spa, image: BRAND_IMAGES.infinitySpa },
  ];

  const active = scenes.find((s) => s.key === scene) || scenes[0];

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    startXRef.current = e.clientX;
    startPanRef.current = panPercent;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    const next = Math.max(0, Math.min(100, startPanRef.current - dx * 0.14));
    setPanPercent(next);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section className="py-20 lg:py-28 bg-[#0C0C0C] border-y border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
              {t.virtualTour.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#F1E9DC]">
              {t.virtualTour.heading}
            </h2>
          </div>
          <p className="text-sm text-[#9E988E] max-w-md">{t.virtualTour.subtitle}</p>
        </div>

        {/* Interactive Panoramic Viewport */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative h-[420px] sm:h-[520px] w-full overflow-hidden border border-[#C9A15B]/25 cursor-grab active:cursor-grabbing select-none bg-[#080808]"
        >
          <img
            src={active.image}
            alt={active.label}
            draggable={false}
            style={{ objectPosition: `${panPercent}% 50%` }}
            className="w-full h-full object-cover scale-125 transition-[object-position] duration-75"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-[#080808]/40" />

          {/* Top Compass & Heading Indicator */}
          <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 bg-[#080808]/90 border border-[#C9A15B]/30 px-3.5 py-2 text-xs uppercase tracking-[0.18em] text-[#C9A15B]">
              <Compass className="w-3.5 h-3.5" />
              <span>{active.label}</span>
              <span className="text-[#9E988E] font-mono tabular-nums ml-2">
                {Math.round((panPercent / 100) * 360)}°
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPanPercent(50)}
              className="inline-flex items-center gap-1.5 bg-[#080808]/90 border border-white/15 px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-[#F1E9DC]/80 hover:text-[#C9A15B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.virtualTour.resetView}
            </button>
          </div>

          {/* Bottom Drag Cue & Scene Switcher */}
          <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-xs text-[#F1E9DC]/80">
              <MoveHorizontal className="w-4 h-4 text-[#C9A15B]" />
              <span>{t.virtualTour.dragHint}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {scenes.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => {
                    setScene(s.key);
                    setPanPercent(50);
                  }}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    scene === s.key
                      ? 'bg-[#C9A15B] border-[#C9A15B] text-[#080808] font-semibold'
                      : 'bg-[#080808]/90 border-white/15 text-[#F1E9DC]/80 hover:border-[#C9A15B]/60'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
