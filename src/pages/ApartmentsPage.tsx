import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Columns,
  Info,
  RotateCcw,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_IMAGES } from '../data/defaults';
import {
  pickLang,
  type Apartment,
  type ApartmentCategory,
  type ApartmentStatus,
} from '../types/cms';

/** Clean architectural schematic floor-plan SVG tailored by room count and curved Avenue Residence balcony */
const ArchitecturalFloorPlanSvg: React.FC<{ apt: Apartment }> = ({ apt }) => {
  return (
    <svg
      viewBox="0 0 560 360"
      className="w-full h-full bg-[#0A0A0A] border border-[#C9A15B]/25"
      role="img"
      aria-label={`Architectural schematic floor plan for ${apt.code}`}
    >
      {/* Blueprint grid */}
      <defs>
        <pattern id="fp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(201,161,91,0.08)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="560" height="360" fill="url(#fp-grid)" />

      {/* Outer signature curved balcony shell */}
      <path
        d="M 55 55 H 445 Q 505 55 505 115 V 255 Q 505 305 445 305 H 55 Z"
        fill="rgba(201,161,91,0.06)"
        stroke="#C9A15B"
        strokeWidth="2"
      />
      {/* Inner thermal glazed facade line */}
      <path
        d="M 85 80 H 425 Q 465 80 465 120 V 245 Q 465 275 425 275 H 85 Z"
        fill="#131313"
        stroke="#F1E9DC"
        strokeWidth="1.6"
      />

      {/* Living Salon */}
      <rect
        x="245"
        y="80"
        width="215"
        height="195"
        fill="none"
        stroke="rgba(241,233,220,0.28)"
        strokeDasharray="4 4"
      />
      <text x="355" y="165" textAnchor="middle" fill="#F1E9DC" fontSize="13" letterSpacing="2">
        PANORAMIC SALON
      </text>
      <text x="355" y="185" textAnchor="middle" fill="#C9A15B" fontSize="11">
        {Math.round(apt.areaSqm * 0.38)} m²
      </text>

      {/* Bedrooms / Zones based on room count */}
      <line x1="245" y1="80" x2="245" y2="275" stroke="#F1E9DC" strokeWidth="1.4" />
      <line x1="85" y1="180" x2="245" y2="180" stroke="#F1E9DC" strokeWidth="1.4" />

      <text x="165" y="128" textAnchor="middle" fill="#F1E9DC" fontSize="11" letterSpacing="1.5">
        {apt.rooms === 1 ? 'SLEEPING ALCOVE' : 'MASTER SUITE'}
      </text>
      <text x="165" y="146" textAnchor="middle" fill="#9E988E" fontSize="10">
        {Math.round(apt.areaSqm * 0.22)} m²
      </text>

      <text x="165" y="226" textAnchor="middle" fill="#F1E9DC" fontSize="11" letterSpacing="1.5">
        {apt.rooms >= 3 ? `BEDROOMS (${apt.rooms - 2})` : 'KITCHEN & BATH'}
      </text>
      <text x="165" y="244" textAnchor="middle" fill="#9E988E" fontSize="10">
        {Math.round(apt.areaSqm * 0.24)} m²
      </text>

      {/* Curved Terrace Label */}
      <text
        x="485"
        y="182"
        textAnchor="middle"
        fill="#C9A15B"
        fontSize="10"
        letterSpacing="2"
        transform="rotate(90 485 182)"
      >
        CURVED BALCONY · {apt.balconySqm} m²
      </text>

      {/* Architectural Stamp */}
      <text x="55" y="336" fill="#C9A15B" fontSize="10" letterSpacing="2">
        AVENUE RESIDENCE · {apt.code} · {apt.areaSqm} m² · FLOOR {apt.floor}/{apt.totalFloors}
      </text>
      <text x="505" y="336" textAnchor="end" fill="#9E988E" fontSize="9">
        SCHEMATIC DEMO PLAN
      </text>
    </svg>
  );
};

export const ApartmentsPage: React.FC = () => {
  const { lang, navigate, t } = useLanguage();
  const { apartments } = useCms();

  const [category, setCategory] = useState<'all' | ApartmentCategory>('all');
  const [roomsFilter, setRoomsFilter] = useState<string>('all');
  const [minArea, setMinArea] = useState<string>('');
  const [minFloor, setMinFloor] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApartmentStatus>('all');

  const [selectedApt, setSelectedApt] = useState<Apartment | null>(null);
  const [detailTab, setDetailTab] = useState<'plan' | 'interior'>('plan');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filtered = useMemo(() => {
    return apartments.filter((apt) => {
      if (category !== 'all' && apt.category !== category) return false;
      if (roomsFilter !== 'all') {
        if (roomsFilter === '4+' && apt.rooms < 4) return false;
        if (roomsFilter !== '4+' && apt.rooms !== Number(roomsFilter)) return false;
      }
      if (minArea && apt.areaSqm < Number(minArea)) return false;
      if (minFloor && apt.floor < Number(minFloor)) return false;
      if (maxPrice && apt.priceAzn > Number(maxPrice)) return false;
      if (statusFilter !== 'all' && apt.status !== statusFilter) return false;
      return true;
    });
  }, [apartments, category, roomsFilter, minArea, minFloor, maxPrice, statusFilter]);

  const compareUnits = useMemo(
    () => apartments.filter((a) => compareIds.includes(a.id)),
    [apartments, compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setCategory('all');
    setRoomsFilter('all');
    setMinArea('');
    setMinFloor('');
    setMaxPrice('');
    setStatusFilter('all');
  };

  const openInquiry = (
    apt: Apartment,
    inquiryType: 'apartment' | 'price_quote' | 'callback'
  ) => {
    const title = pickLang(apt, 'title', lang);
    navigate('contact', {
      inquiryType,
      apartmentCode: apt.code,
      apartmentTitle: `${apt.code} — ${title} (${apt.areaSqm} m², ${apt.floor}/${apt.totalFloors})`,
      subject:
        inquiryType === 'price_quote'
          ? `${t.apartments.requestQuote}: ${apt.code}`
          : inquiryType === 'callback'
          ? `${t.apartments.requestCallback}: ${apt.code}`
          : `${t.apartments.inquireThis}: ${apt.code}`,
    });
  };

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
            {t.apartments.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">
            {t.apartments.heading}
          </h1>
          <p className="text-base text-[#9E988E] leading-relaxed">{t.apartments.subtitle}</p>
        </div>

        {/* Transparent Demo Data Notice */}
        <div className="mt-8 bg-[#121212] border border-[#C9A15B]/25 px-5 py-3.5 flex items-start gap-3 text-xs text-[#F1E9DC]/80">
          <Info className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
          <span>{t.apartments.demoBanner}</span>
        </div>

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          {(['all', 'studio', 'residence', 'duplex', 'penthouse'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#C9A15B] text-[#080808] font-semibold'
                  : 'text-[#F1E9DC]/75 hover:text-[#C9A15B]'
              }`}
            >
              {cat === 'all' ? t.apartments.allCategories : t.apartments.categories[cat]}
            </button>
          ))}
        </div>

        {/* 5 Interactive Filters */}
        <div className="mt-6 bg-[#111111] border border-white/10 p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E] mb-2">
              {t.apartments.filterRooms}
            </label>
            <select
              value={roomsFilter}
              onChange={(e) => setRoomsFilter(e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2.5 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
            >
              <option value="all">{t.apartments.any}</option>
              <option value="1">1 {t.apartments.roomsUnit}</option>
              <option value="2">2 {t.apartments.roomsUnit}</option>
              <option value="3">3 {t.apartments.roomsUnit}</option>
              <option value="4+">4+ {t.apartments.roomsUnit}</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E] mb-2">
              {t.apartments.filterArea} (min)
            </label>
            <input
              type="number"
              min={0}
              placeholder="60"
              value={minArea}
              onChange={(e) => setMinArea(e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2.5 text-sm text-[#F1E9DC] tabular-nums focus:border-[#C9A15B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E] mb-2">
              {t.apartments.filterFloor} (min)
            </label>
            <input
              type="number"
              min={1}
              max={20}
              placeholder="1"
              value={minFloor}
              onChange={(e) => setMinFloor(e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2.5 text-sm text-[#F1E9DC] tabular-nums focus:border-[#C9A15B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E] mb-2">
              {t.apartments.filterPrice}
            </label>
            <input
              type="number"
              min={0}
              step={25000}
              placeholder="1200000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2.5 text-sm text-[#F1E9DC] tabular-nums focus:border-[#C9A15B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E] mb-2">
              {t.apartments.filterStatus}
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | ApartmentStatus)}
              className="w-full bg-[#080808] border border-white/15 px-3 py-2.5 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
            >
              <option value="all">{t.apartments.any}</option>
              <option value="available">{t.apartments.statuses.available}</option>
              <option value="reserved">{t.apartments.statuses.reserved}</option>
              <option value="sold">{t.apartments.statuses.sold}</option>
            </select>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-white/20 text-xs uppercase tracking-[0.16em] text-[#F1E9DC]/80 hover:border-[#C9A15B] hover:text-[#C9A15B] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.apartments.resetFilters}
          </button>
        </div>

        {/* Result Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#9E988E]">
          <span className="tabular-nums">
            {filtered.length} {t.apartments.showingCount}
          </span>
          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="inline-flex items-center gap-2 text-[#C9A15B] hover:underline cursor-pointer"
            >
              <Columns className="w-3.5 h-3.5" />
              {t.apartments.compareOpen} ({compareIds.length}/3)
            </button>
          )}
        </div>

        {/* Residence Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 border border-white/10 p-14 text-center text-[#9E988E]">
            {t.apartments.noMatches}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((apt) => {
              const isComparing = compareIds.includes(apt.id);
              const statusColor =
                apt.status === 'available'
                  ? 'text-[#C9A15B]'
                  : apt.status === 'reserved'
                  ? 'text-amber-300/80'
                  : 'text-[#9E988E]';

              return (
                <article
                  key={apt.id}
                  className="bg-[#111111] border border-white/10 hover:border-[#C9A15B]/45 transition-colors flex flex-col"
                >
                  <div
                    onClick={() => {
                      setSelectedApt(apt);
                      setDetailTab('plan');
                    }}
                    className="relative h-60 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={apt.imageUrl || BRAND_IMAGES.luxuryInterior}
                      alt={pickLang(apt, 'title', lang)}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em]">
                      <span className="bg-[#080808]/90 px-2.5 py-1 text-[#C9A15B] font-mono">
                        {apt.code}
                      </span>
                      <span className={`bg-[#080808]/90 px-2.5 py-1 ${statusColor}`}>
                        {t.apartments.statuses[apt.status]}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#9E988E]">
                        {t.apartments.categories[apt.category]} · {apt.tower} · {apt.exposure}
                        {apt.isDemo ? ` · ${t.apartments.demoTag}` : ''}
                      </p>
                      <h2 className="font-serif text-2xl text-[#F1E9DC]">
                        {pickLang(apt, 'title', lang)}
                      </h2>
                      <p className="text-sm text-[#9E988E] line-clamp-2 leading-relaxed">
                        {pickLang(apt, 'description', lang)}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-xs tabular-nums">
                        <div>
                          <span className="block text-[#9E988E]">{t.apartments.areaLabel}</span>
                          <span className="text-[#F1E9DC] font-medium">{apt.areaSqm} m²</span>
                        </div>
                        <div>
                          <span className="block text-[#9E988E]">{t.apartments.filterRooms}</span>
                          <span className="text-[#F1E9DC] font-medium">
                            {apt.rooms} {t.apartments.roomsUnit}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[#9E988E]">{t.apartments.floorLabel}</span>
                          <span className="text-[#F1E9DC] font-medium">
                            {apt.floor} / {apt.totalFloors}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.16em] text-[#9E988E]">
                            {t.apartments.priceLabel}
                          </span>
                          <span className="font-serif text-2xl text-[#C9A15B] tabular-nums">
                            {apt.priceAzn.toLocaleString('en-US')} AZN
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleCompare(apt.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                            isComparing
                              ? 'border-[#C9A15B] bg-[#C9A15B]/15 text-[#C9A15B]'
                              : 'border-white/15 text-[#9E988E] hover:text-[#F1E9DC]'
                          }`}
                        >
                          {isComparing && <Check className="w-3 h-3" />}
                          {isComparing ? t.apartments.compareAdded : t.apartments.compareAdd}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedApt(apt);
                          setDetailTab('plan');
                        }}
                        className="w-full py-3 border border-[#C9A15B]/60 text-[#C9A15B] text-xs uppercase tracking-[0.2em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {t.apartments.viewDetails}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Comparison Bar */}
      {compareUnits.length > 0 && (
        <div className="fixed bottom-6 right-5 left-5 sm:left-auto z-30 bg-[#151515] border border-[#C9A15B] px-5 py-3.5 shadow-2xl flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#F1E9DC]">
            <span className="text-[#C9A15B] font-semibold mr-2">
              {compareUnits.map((u) => u.code).join(' · ')}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs uppercase tracking-[0.16em] text-[#9E988E] hover:text-[#F1E9DC] cursor-pointer"
            >
              {t.apartments.compareClear}
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="px-4 py-2 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
            >
              {t.apartments.compareOpen}
            </button>
          </div>
        </div>
      )}

      {/* Apartment Detail Modal */}
      {selectedApt && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedApt(null)}
        >
          <div
            className="bg-[#121212] border border-[#C9A15B]/35 max-w-5xl w-full my-8 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A15B]">
                  {selectedApt.code} · {t.apartments.categories[selectedApt.category]} ·{' '}
                  {t.apartments.statuses[selectedApt.status]}
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#F1E9DC]">
                  {pickLang(selectedApt, 'title', lang)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApt(null)}
                className="p-2 text-[#9E988E] hover:text-[#C9A15B] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual / Floor Plan Tabs */}
              <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 space-y-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDetailTab('plan')}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer ${
                      detailTab === 'plan'
                        ? 'bg-[#C9A15B] text-[#080808] font-semibold'
                        : 'border border-white/15 text-[#F1E9DC]/75'
                    }`}
                  >
                    {t.apartments.floorPlanTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetailTab('interior')}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer ${
                      detailTab === 'interior'
                        ? 'bg-[#C9A15B] text-[#080808] font-semibold'
                        : 'border border-white/15 text-[#F1E9DC]/75'
                    }`}
                  >
                    {t.apartments.interiorTab}
                  </button>
                </div>

                <div className="h-[300px] sm:h-[360px]">
                  {detailTab === 'plan' ? (
                    selectedApt.floorPlanUrl ? (
                      <img
                        src={selectedApt.floorPlanUrl}
                        alt={`${selectedApt.code} floor plan`}
                        className="w-full h-full object-contain bg-[#080808] border border-white/10"
                      />
                    ) : (
                      <ArchitecturalFloorPlanSvg apt={selectedApt} />
                    )
                  ) : (
                    <img
                      src={selectedApt.imageUrl || BRAND_IMAGES.luxuryInterior}
                      alt={pickLang(selectedApt, 'title', lang)}
                      className="w-full h-full object-cover border border-white/10"
                    />
                  )}
                </div>
              </div>

              {/* Specifications & Contextual Inquiry Handoff */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                      {t.apartments.priceLabel} ({t.apartments.demoTag})
                    </span>
                    <div className="font-serif text-4xl text-[#C9A15B] tabular-nums mt-1">
                      {selectedApt.priceAzn.toLocaleString('en-US')} AZN
                    </div>
                  </div>

                  <p className="text-sm text-[#F1E9DC]/80 leading-relaxed">
                    {pickLang(selectedApt, 'description', lang)}
                  </p>

                  <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs pt-4 border-t border-white/10 tabular-nums">
                    <div>
                      <dt className="text-[#9E988E]">{t.apartments.areaLabel}</dt>
                      <dd className="text-[#F1E9DC] font-medium mt-0.5">{selectedApt.areaSqm} m²</dd>
                    </div>
                    <div>
                      <dt className="text-[#9E988E]">{t.apartments.balconyLabel}</dt>
                      <dd className="text-[#F1E9DC] font-medium mt-0.5">
                        {selectedApt.balconySqm} m²
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9E988E]">{t.apartments.floorLabel}</dt>
                      <dd className="text-[#F1E9DC] font-medium mt-0.5">
                        {selectedApt.floor} / {selectedApt.totalFloors}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9E988E]">{t.apartments.ceilingLabel}</dt>
                      <dd className="text-[#F1E9DC] font-medium mt-0.5">
                        {selectedApt.ceilingHeight} m
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9E988E]">{t.apartments.towerLabel}</dt>
                      <dd className="text-[#F1E9DC] font-medium mt-0.5">{selectedApt.tower}</dd>
                    </div>
                    <div>
                      <dt className="text-[#9E988E]">{t.apartments.exposureLabel}</dt>
                      <dd className="text-[#F1E9DC] font-medium mt-0.5">{selectedApt.exposure}</dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => openInquiry(selectedApt, 'apartment')}
                    className="w-full py-3.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E6C78B] transition-colors cursor-pointer"
                  >
                    {t.apartments.inquireThis}
                  </button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => openInquiry(selectedApt, 'price_quote')}
                      className="py-2.5 border border-[#C9A15B]/50 text-[#C9A15B] text-[11px] uppercase tracking-[0.14em] hover:bg-[#C9A15B]/10 transition-colors cursor-pointer"
                    >
                      {t.apartments.requestQuote}
                    </button>
                    <button
                      type="button"
                      onClick={() => openInquiry(selectedApt, 'callback')}
                      className="py-2.5 border border-white/20 text-[#F1E9DC]/85 text-[11px] uppercase tracking-[0.14em] hover:border-[#C9A15B]/60 transition-colors cursor-pointer"
                    >
                      {t.apartments.requestCallback}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Apartment Comparison Modal */}
      {compareOpen && compareUnits.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="bg-[#121212] border border-[#C9A15B]/35 max-w-5xl w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <h2 className="font-serif text-3xl text-[#F1E9DC]">{t.apartments.compareTitle}</h2>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="p-2 text-[#9E988E] hover:text-[#C9A15B] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-3 pr-4 text-xs uppercase tracking-[0.18em] text-[#9E988E]">
                      —
                    </th>
                    {compareUnits.map((u) => (
                      <th key={u.id} className="py-3 px-4 font-serif text-xl text-[#C9A15B]">
                        {u.code} · {pickLang(u, 'title', lang)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="py-3 pr-4 text-[#9E988E]">{t.apartments.priceLabel}</td>
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-3 px-4 text-[#F1E9DC] font-medium">
                        {u.priceAzn.toLocaleString('en-US')} AZN
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#9E988E]">{t.apartments.areaLabel}</td>
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-3 px-4">
                        {u.areaSqm} m²
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#9E988E]">{t.apartments.filterRooms}</td>
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-3 px-4">
                        {u.rooms} {t.apartments.roomsUnit}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#9E988E]">{t.apartments.floorLabel}</td>
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-3 px-4">
                        {u.floor} / {u.totalFloors}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#9E988E]">{t.apartments.balconyLabel}</td>
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-3 px-4">
                        {u.balconySqm} m²
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#9E988E]">{t.apartments.ceilingLabel}</td>
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-3 px-4">
                        {u.ceilingHeight} m
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#9E988E]">{t.apartments.filterStatus}</td>
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-3 px-4 text-[#C9A15B]">
                        {t.apartments.statuses[u.status]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 pr-4" />
                    {compareUnits.map((u) => (
                      <td key={u.id} className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => {
                            setCompareOpen(false);
                            openInquiry(u, 'apartment');
                          }}
                          className="px-4 py-2 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
                        >
                          {t.apartments.inquireThis}
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
