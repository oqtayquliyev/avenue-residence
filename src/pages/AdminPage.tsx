import React, { useState } from 'react';
import {
  Check,
  Database,
  Download,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_IMAGES } from '../data/defaults';
import type {
  Apartment,
  ApartmentCategory,
  ApartmentStatus,
  GalleryCategory,
  InquiryStatus,
  NewsCategory,
  ProgressStatus,
  SiteContent,
} from '../types/cms';

type AdminTab =
  | 'inquiries'
  | 'apartments'
  | 'gallery'
  | 'progress'
  | 'news'
  | 'investments'
  | 'settings';

export const AdminPage: React.FC = () => {
  const { t } = useLanguage();
  const {
    user,
    authReady,
    isAdmin,
    signInAdmin,
    signOutAdmin,
    inquiries,
    apartments,
    gallery,
    progress,
    news,
    investments,
    siteContent,
    refreshInquiries,
    updateInquiryAdmin,
    deleteInquiryAdmin,
    saveApartment,
    deleteApartment,
    saveGalleryItem,
    deleteGalleryItem,
    saveProgress,
    deleteProgress,
    saveNews,
    deleteNews,
    saveInvestment,
    saveSiteContent,
    seedDefaultsToFirestore,
  } = useCms();

  const [tab, setTab] = useState<AdminTab>('inquiries');
  const [statusMessage, setStatusMessage] = useState('');
  const [busy, setBusy] = useState(false);

  // Settings form state
  const [settingsDraft, setSettingsDraft] = useState<SiteContent>(siteContent);

  // Quick Add Apartment draft
  const [aptDraft, setAptDraft] = useState({
    code: 'AR-11A',
    category: 'residence' as ApartmentCategory,
    rooms: 3,
    areaSqm: 138,
    floor: 11,
    totalFloors: 16,
    priceAzn: 552000,
    status: 'available' as ApartmentStatus,
    tower: 'A Blok',
    exposure: 'Cənub',
    balconySqm: 18,
    ceilingHeight: 3.4,
    titleAz: '3 Otaqlı Yeni Rezidensiya',
    titleEn: '3-Room Residence',
    titleRu: '3-комнатная резиденция',
    descriptionAz: 'Panoramik eyvanlı müasir mənzil planlaması.',
    descriptionEn: 'Contemporary apartment with curved panoramic balcony.',
    descriptionRu: 'Современная резиденция с панорамным балконом.',
    imageUrl: BRAND_IMAGES.luxuryInterior,
    floorPlanUrl: '',
    isDemo: true,
    featured: true,
  });

  // Quick Add Gallery draft
  const [galDraft, setGalDraft] = useState({
    category: 'exterior' as GalleryCategory,
    titleAz: '',
    titleEn: '',
    titleRu: '',
    captionAz: '',
    imageUrl: '',
  });

  // Quick Add Progress draft
  const [progDraft, setProgDraft] = useState({
    stageCode: 'MƏRHƏLƏ 07',
    dateLabel: '2026 Q1',
    completionPercent: 50,
    status: 'in_progress' as ProgressStatus,
    titleAz: '',
    descriptionAz: '',
    imageUrl: BRAND_IMAGES.twilightFacade,
  });

  // Quick Add News draft
  const [newsDraft, setNewsDraft] = useState({
    category: 'project' as NewsCategory,
    titleAz: '',
    summaryAz: '',
    bodyAz: '',
    publishedLabel: new Date().toLocaleDateString('az-AZ'),
    coverImage: BRAND_IMAGES.twilightFacade,
  });

  const flash = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  const exportInquiriesCsv = () => {
    const headers = [
      'ID',
      'Type',
      'Status',
      'FullName',
      'Phone',
      'Email',
      'Subject',
      'ApartmentCode',
      'InvestmentTier',
      'Budget',
      'PreferredDate',
      'Language',
      'Message',
      'AdminNotes',
    ];
    const escapeCsv = (val: string) => `"${String(val || '').replace(/"/g, '""')}"`;
    const rows = inquiries.map((inq) =>
      [
        inq.id,
        inq.inquiryType,
        inq.status,
        inq.fullName,
        inq.phone,
        inq.email,
        inq.subject,
        inq.apartmentCode,
        inq.investmentTier,
        inq.investmentBudget,
        inq.preferredDate,
        inq.language,
        inq.message,
        inq.adminNotes,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `avenue_residence_leads_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!authReady) {
    return (
      <div className="min-h-[70vh] bg-[#080808] pt-36 flex items-center justify-center text-sm text-[#9E988E]">
        Loading authentication...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-[#080808] text-[#F1E9DC] pt-36 pb-24 px-5 flex items-center justify-center">
        <div className="bg-[#111111] border border-[#C9A15B]/30 max-w-md w-full p-10 text-center space-y-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">AVENUE CMS</p>
          <h1 className="font-serif text-3xl text-[#F1E9DC]">{t.admin.title}</h1>
          <p className="text-sm text-[#9E988E] leading-relaxed">{t.admin.subtitle}</p>
          <button
            type="button"
            onClick={() => signInAdmin()}
            className="w-full py-3.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E6C78B] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {t.admin.signInGoogle}
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] bg-[#080808] text-[#F1E9DC] pt-36 pb-24 px-5 flex items-center justify-center">
        <div className="bg-[#111111] border border-red-500/30 max-w-md w-full p-10 text-center space-y-5">
          <ShieldAlert className="w-10 h-10 text-[#C9A15B] mx-auto" />
          <h1 className="font-serif text-3xl text-[#F1E9DC]">{t.admin.unauthorizedTitle}</h1>
          <p className="text-sm text-[#9E988E]">{t.admin.unauthorizedBody}</p>
          <p className="text-xs font-mono text-[#9E988E]">{user.email}</p>
          <button
            type="button"
            onClick={() => signOutAdmin()}
            className="px-6 py-2.5 border border-white/20 text-xs uppercase tracking-[0.18em] hover:border-[#C9A15B] hover:text-[#C9A15B] cursor-pointer"
          >
            {t.admin.signOut}
          </button>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'inquiries', label: `${t.admin.tabs.inquiries} (${inquiries.length})` },
    { id: 'apartments', label: `${t.admin.tabs.apartments} (${apartments.length})` },
    { id: 'gallery', label: `${t.admin.tabs.gallery} (${gallery.length})` },
    { id: 'progress', label: `${t.admin.tabs.progress} (${progress.length})` },
    { id: 'news', label: `${t.admin.tabs.news} (${news.length})` },
    { id: 'investments', label: `${t.admin.tabs.investments} (${investments.length})` },
    { id: 'settings', label: t.admin.tabs.settings },
  ];

  const handleSeed = async () => {
    setBusy(true);
    try {
      await seedDefaultsToFirestore();
      flash('Bütün nümunə məlumatlar Firestore bazasına yazıldı.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Admin Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
              CMS · {user.email}
            </p>
            <h1 className="mt-1 font-serif text-4xl text-[#F1E9DC]">{t.admin.title}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={handleSeed}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C9A15B]/50 text-[#C9A15B] text-xs uppercase tracking-[0.16em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer disabled:opacity-50"
            >
              <Database className="w-3.5 h-3.5" />
              {t.admin.seedDefaults}
            </button>
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 text-xs uppercase tracking-[0.16em] text-[#F1E9DC]/80 hover:text-[#C9A15B] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.admin.signOut}
            </button>
          </div>
        </div>

        {statusMessage && (
          <div className="mt-5 bg-[#151515] border border-[#C9A15B] px-4 py-3 text-xs text-[#C9A15B] flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                if (item.id === 'settings') setSettingsDraft(siteContent);
              }}
              className={`px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-[#C9A15B] text-[#080808] font-semibold'
                  : 'text-[#F1E9DC]/75 hover:text-[#C9A15B]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* TAB 1: LEADS / INQUIRIES */}
        {tab === 'inquiries' && (
          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => refreshInquiries()}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 text-xs uppercase tracking-[0.16em] hover:border-[#C9A15B] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Yenilə
              </button>
              <button
                type="button"
                onClick={exportInquiriesCsv}
                disabled={inquiries.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] disabled:opacity-40 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {t.admin.exportCsv}
              </button>
            </div>

            {inquiries.length === 0 ? (
              <div className="border border-white/10 p-10 text-center text-sm text-[#9E988E]">
                Hələlik yeni müraciət daxil olmayıb.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-[#111111] border border-white/10 p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
                  >
                    <div className="lg:col-span-7 space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A15B]">
                        {inq.inquiryType} · {inq.language.toUpperCase()}
                        {inq.apartmentCode ? ` · ${inq.apartmentCode}` : ''}
                        {inq.investmentTier ? ` · ${inq.investmentTier}` : ''}
                      </p>
                      <h3 className="font-serif text-2xl text-[#F1E9DC]">{inq.fullName}</h3>
                      <p className="text-xs text-[#F1E9DC]/80 tabular-nums">
                        {inq.phone} {inq.email ? `· ${inq.email}` : ''}{' '}
                        {inq.preferredDate ? `· Tarix: ${inq.preferredDate}` : ''}
                        {inq.investmentBudget ? `· Büdcə: ${inq.investmentBudget}` : ''}
                      </p>
                      {inq.subject && (
                        <p className="text-xs text-[#C9A15B]/85">{inq.subject}</p>
                      )}
                      {inq.message && (
                        <p className="text-sm text-[#9E988E] pt-1">{inq.message}</p>
                      )}
                    </div>

                    <div className="lg:col-span-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
                      <select
                        value={inq.status}
                        onChange={async (e) => {
                          await updateInquiryAdmin(
                            inq.id,
                            e.target.value as InquiryStatus,
                            inq.adminNotes
                          );
                          flash(t.admin.saved);
                        }}
                        className="bg-[#080808] border border-white/15 px-3 py-2 text-xs text-[#F1E9DC]"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteInquiryAdmin(inq.id);
                          flash('Silindi');
                        }}
                        className="p-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 cursor-pointer"
                        aria-label={t.admin.delete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: APARTMENTS */}
        {tab === 'apartments' && (
          <div className="mt-8 space-y-8">
            <div className="bg-[#111111] border border-[#C9A15B]/25 p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#F1E9DC]">{t.admin.add} (Mənzil)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <input
                  placeholder="Kod (AR-11A)"
                  value={aptDraft.code}
                  onChange={(e) => setAptDraft({ ...aptDraft, code: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <input
                  placeholder="Başlıq (AZ)"
                  value={aptDraft.titleAz}
                  onChange={(e) => setAptDraft({ ...aptDraft, titleAz: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <select
                  value={aptDraft.category}
                  onChange={(e) =>
                    setAptDraft({ ...aptDraft, category: e.target.value as ApartmentCategory })
                  }
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                >
                  <option value="studio">Studio</option>
                  <option value="residence">Residence</option>
                  <option value="duplex">Duplex</option>
                  <option value="penthouse">Penthouse</option>
                </select>
                <select
                  value={aptDraft.status}
                  onChange={(e) =>
                    setAptDraft({ ...aptDraft, status: e.target.value as ApartmentStatus })
                  }
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                >
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                </select>
                <input
                  type="number"
                  placeholder="Otaq"
                  value={aptDraft.rooms}
                  onChange={(e) => setAptDraft({ ...aptDraft, rooms: Number(e.target.value) })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5 tabular-nums"
                />
                <input
                  type="number"
                  placeholder="Sahə m²"
                  value={aptDraft.areaSqm}
                  onChange={(e) => setAptDraft({ ...aptDraft, areaSqm: Number(e.target.value) })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5 tabular-nums"
                />
                <input
                  type="number"
                  placeholder="Mərtəbə"
                  value={aptDraft.floor}
                  onChange={(e) => setAptDraft({ ...aptDraft, floor: Number(e.target.value) })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5 tabular-nums"
                />
                <input
                  type="number"
                  placeholder="Qiymət AZN"
                  value={aptDraft.priceAzn}
                  onChange={(e) => setAptDraft({ ...aptDraft, priceAzn: Number(e.target.value) })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5 tabular-nums"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  await saveApartment({ id: '', ...aptDraft }, true);
                  flash(t.admin.saved);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {t.admin.add}
              </button>
            </div>

            <div className="space-y-3">
              {apartments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-[#111111] border border-white/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <span className="font-mono text-[#C9A15B] mr-2">{apt.code}</span>
                    <span className="text-sm text-[#F1E9DC] font-medium">{apt.titleAz}</span>
                    <span className="text-[#9E988E] ml-3 tabular-nums">
                      {apt.rooms} otaq · {apt.areaSqm} m² · Mərtəbə {apt.floor} ·{' '}
                      {apt.priceAzn.toLocaleString('en-US')} AZN
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <select
                      value={apt.status}
                      onChange={async (e) => {
                        await saveApartment(
                          { ...apt, status: e.target.value as ApartmentStatus },
                          false
                        );
                        flash(t.admin.saved);
                      }}
                      className="bg-[#080808] border border-white/15 px-2.5 py-1.5"
                    >
                      <option value="available">Available</option>
                      <option value="reserved">Reserved</option>
                      <option value="sold">Sold</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        const updated: Apartment = {
                          ...apt,
                          priceAzn: apt.priceAzn + 10000,
                          isDemo: false,
                        };
                        await saveApartment(updated, false);
                        flash(t.admin.saved);
                      }}
                      className="px-3 py-1.5 border border-[#C9A15B]/40 text-[#C9A15B] cursor-pointer"
                    >
                      +10k AZN
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteApartment(apt.id);
                        flash('Silindi');
                      }}
                      className="p-1.5 border border-red-500/30 text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GALLERY */}
        {tab === 'gallery' && (
          <div className="mt-8 space-y-6">
            <div className="bg-[#111111] border border-[#C9A15B]/25 p-6 space-y-4 text-xs">
              <h2 className="font-serif text-2xl text-[#F1E9DC]">{t.admin.add} (Qalereya)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <select
                  value={galDraft.category}
                  onChange={(e) =>
                    setGalDraft({ ...galDraft, category: e.target.value as GalleryCategory })
                  }
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                >
                  <option value="exterior">Exterior</option>
                  <option value="details">Details</option>
                  <option value="territory">Territory</option>
                  <option value="landscape">Landscape</option>
                  <option value="interior">Interior</option>
                  <option value="aerial">Aerial</option>
                </select>
                <input
                  placeholder="Başlıq (AZ)"
                  value={galDraft.titleAz}
                  onChange={(e) => setGalDraft({ ...galDraft, titleAz: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <input
                  placeholder="Açıqlama (AZ)"
                  value={galDraft.captionAz}
                  onChange={(e) => setGalDraft({ ...galDraft, captionAz: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <input
                  placeholder="Şəkil URL (https://...)"
                  value={galDraft.imageUrl}
                  onChange={(e) => setGalDraft({ ...galDraft, imageUrl: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!galDraft.titleAz || !galDraft.imageUrl) return;
                  await saveGalleryItem(
                    {
                      id: '',
                      category: galDraft.category,
                      titleAz: galDraft.titleAz,
                      titleEn: galDraft.titleEn || galDraft.titleAz,
                      titleRu: galDraft.titleRu || galDraft.titleAz,
                      captionAz: galDraft.captionAz,
                      captionEn: galDraft.captionAz,
                      captionRu: galDraft.captionAz,
                      imageUrl: galDraft.imageUrl,
                      aspect: 'wide',
                      sortOrder: gallery.length + 1,
                    },
                    true
                  );
                  setGalDraft({
                    category: 'exterior',
                    titleAz: '',
                    titleEn: '',
                    titleRu: '',
                    captionAz: '',
                    imageUrl: '',
                  });
                  flash(t.admin.saved);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {t.admin.add}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((g) => (
                <div key={g.id} className="bg-[#111111] border border-white/10 overflow-hidden">
                  <img src={g.imageUrl} alt={g.titleAz} className="w-full h-36 object-cover" />
                  <div className="p-3 flex items-center justify-between gap-2 text-xs">
                    <div className="truncate">
                      <span className="text-[#C9A15B] block text-[10px] uppercase">{g.category}</span>
                      <span className="text-[#F1E9DC]">{g.titleAz}</span>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteGalleryItem(g.id);
                        flash('Silindi');
                      }}
                      className="p-1.5 text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CONSTRUCTION PROGRESS */}
        {tab === 'progress' && (
          <div className="mt-8 space-y-6">
            <div className="bg-[#111111] border border-[#C9A15B]/25 p-6 space-y-4 text-xs">
              <h2 className="font-serif text-2xl text-[#F1E9DC]">{t.admin.add} (Tikinti mərhələsi)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <input
                  placeholder="Mərhələ kodu"
                  value={progDraft.stageCode}
                  onChange={(e) => setProgDraft({ ...progDraft, stageCode: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <input
                  placeholder="Tarix"
                  value={progDraft.dateLabel}
                  onChange={(e) => setProgDraft({ ...progDraft, dateLabel: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <input
                  placeholder="Başlıq (AZ)"
                  value={progDraft.titleAz}
                  onChange={(e) => setProgDraft({ ...progDraft, titleAz: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  placeholder="%"
                  value={progDraft.completionPercent}
                  onChange={(e) =>
                    setProgDraft({ ...progDraft, completionPercent: Number(e.target.value) })
                  }
                  className="bg-[#080808] border border-white/15 px-3 py-2.5 tabular-nums"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Mərhələ təsviri (AZ)"
                value={progDraft.descriptionAz}
                onChange={(e) => setProgDraft({ ...progDraft, descriptionAz: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!progDraft.titleAz) return;
                  await saveProgress(
                    {
                      id: '',
                      stageCode: progDraft.stageCode,
                      dateLabel: progDraft.dateLabel,
                      completionPercent: progDraft.completionPercent,
                      status: progDraft.status,
                      titleAz: progDraft.titleAz,
                      titleEn: progDraft.titleAz,
                      titleRu: progDraft.titleAz,
                      descriptionAz: progDraft.descriptionAz,
                      descriptionEn: progDraft.descriptionAz,
                      descriptionRu: progDraft.descriptionAz,
                      imageUrl: progDraft.imageUrl,
                      sortOrder: progress.length + 1,
                    },
                    true
                  );
                  setProgDraft({ ...progDraft, titleAz: '', descriptionAz: '' });
                  flash(t.admin.saved);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {t.admin.add}
              </button>
            </div>

            <div className="space-y-3">
              {progress.map((ms) => (
                <div
                  key={ms.id}
                  className="bg-[#111111] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <span className="font-mono text-[#C9A15B] mr-2">{ms.stageCode}</span>
                    <span className="text-sm text-[#F1E9DC]">{ms.titleAz}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      defaultValue={ms.completionPercent}
                      onBlur={async (e) => {
                        const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                        await saveProgress(
                          {
                            ...ms,
                            completionPercent: val,
                            status: val === 100 ? 'completed' : val > 0 ? 'in_progress' : 'upcoming',
                          },
                          false
                        );
                        flash(t.admin.saved);
                      }}
                      className="w-20 bg-[#080808] border border-white/15 px-2 py-1 tabular-nums"
                    />
                    <span className="text-[#C9A15B]">%</span>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteProgress(ms.id);
                        flash('Silindi');
                      }}
                      className="p-1.5 text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: NEWS */}
        {tab === 'news' && (
          <div className="mt-8 space-y-6">
            <div className="bg-[#111111] border border-[#C9A15B]/25 p-6 space-y-4 text-xs">
              <h2 className="font-serif text-2xl text-[#F1E9DC]">{t.admin.add} (Xəbər)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <select
                  value={newsDraft.category}
                  onChange={(e) =>
                    setNewsDraft({ ...newsDraft, category: e.target.value as NewsCategory })
                  }
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                >
                  <option value="project">Project</option>
                  <option value="architecture">Architecture</option>
                  <option value="investment">Investment</option>
                  <option value="events">Events</option>
                  <option value="announcements">Announcements</option>
                </select>
                <input
                  placeholder="Başlıq (AZ)"
                  value={newsDraft.titleAz}
                  onChange={(e) => setNewsDraft({ ...newsDraft, titleAz: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
                <input
                  placeholder="Tarix"
                  value={newsDraft.publishedLabel}
                  onChange={(e) => setNewsDraft({ ...newsDraft, publishedLabel: e.target.value })}
                  className="bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
              <input
                placeholder="Qısa xülasə (AZ)"
                value={newsDraft.summaryAz}
                onChange={(e) => setNewsDraft({ ...newsDraft, summaryAz: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
              />
              <textarea
                rows={4}
                placeholder="Məqalə mətni (AZ)"
                value={newsDraft.bodyAz}
                onChange={(e) => setNewsDraft({ ...newsDraft, bodyAz: e.target.value })}
                className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!newsDraft.titleAz || !newsDraft.bodyAz) return;
                  await saveNews(
                    {
                      id: '',
                      category: newsDraft.category,
                      titleAz: newsDraft.titleAz,
                      titleEn: newsDraft.titleAz,
                      titleRu: newsDraft.titleAz,
                      summaryAz: newsDraft.summaryAz,
                      summaryEn: newsDraft.summaryAz,
                      summaryRu: newsDraft.summaryAz,
                      bodyAz: newsDraft.bodyAz,
                      bodyEn: newsDraft.bodyAz,
                      bodyRu: newsDraft.bodyAz,
                      coverImage: newsDraft.coverImage,
                      publishedLabel: newsDraft.publishedLabel,
                      author: 'Avenue Residence',
                    },
                    true
                  );
                  setNewsDraft({ ...newsDraft, titleAz: '', summaryAz: '', bodyAz: '' });
                  flash(t.admin.saved);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {t.admin.add}
              </button>
            </div>

            <div className="space-y-3">
              {news.map((art) => (
                <div
                  key={art.id}
                  className="bg-[#111111] border border-white/10 p-4 flex items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <span className="text-[#C9A15B] uppercase mr-2">{art.category}</span>
                    <span className="text-sm text-[#F1E9DC]">{art.titleAz}</span>
                    <span className="text-[#9E988E] ml-3">{art.publishedLabel}</span>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteNews(art.id);
                      flash('Silindi');
                    }}
                    className="p-1.5 text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: INVESTMENT PROPOSALS */}
        {tab === 'investments' && (
          <div className="mt-8 space-y-4">
            {investments.map((inv) => (
              <div
                key={inv.id}
                className="bg-[#111111] border border-white/10 p-5 space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[#C9A15B] uppercase">{inv.tierKey}</span>
                  <span className="text-[#9E988E]">{inv.minUnitsNote}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    defaultValue={inv.titleAz}
                    onBlur={async (e) => {
                      await saveInvestment({ ...inv, titleAz: e.target.value }, false);
                      flash(t.admin.saved);
                    }}
                    className="bg-[#080808] border border-white/15 px-3 py-2 text-[#F1E9DC]"
                  />
                  <input
                    defaultValue={inv.minUnitsNote}
                    onBlur={async (e) => {
                      await saveInvestment({ ...inv, minUnitsNote: e.target.value }, false);
                      flash(t.admin.saved);
                    }}
                    className="bg-[#080808] border border-white/15 px-3 py-2 text-[#F1E9DC]"
                  />
                </div>
                <textarea
                  rows={2}
                  defaultValue={inv.summaryAz}
                  onBlur={async (e) => {
                    await saveInvestment({ ...inv, summaryAz: e.target.value }, false);
                    flash(t.admin.saved);
                  }}
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2 text-[#F1E9DC]"
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 7: SITE SETTINGS & MULTILINGUAL OVERRIDES */}
        {tab === 'settings' && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await saveSiteContent(settingsDraft);
              flash(t.admin.saved);
            }}
            className="mt-8 bg-[#111111] border border-white/10 p-7 space-y-5 text-xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[#9E988E] mb-1.5">Telefon</label>
                <input
                  value={settingsDraft.phoneDisplay}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
              <div>
                <label className="block text-[#9E988E] mb-1.5">E-mail</label>
                <input
                  value={settingsDraft.emailDisplay}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, emailDisplay: e.target.value })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
              <div>
                <label className="block text-[#9E988E] mb-1.5">WhatsApp (994...)</label>
                <input
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#9E988E] mb-1.5">Xəritə Enliyi (Latitude)</label>
                <input
                  type="number"
                  step="0.0001"
                  value={settingsDraft.mapLat}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, mapLat: Number(e.target.value) })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[#9E988E] mb-1.5">Xəritə Uzunluğu (Longitude)</label>
                <input
                  type="number"
                  step="0.0001"
                  value={settingsDraft.mapLng}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, mapLng: Number(e.target.value) })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5 tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[#9E988E] mb-1.5">Hero Başlıq (AZ)</label>
                <input
                  value={settingsDraft.heroTitleAz}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroTitleAz: e.target.value })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
              <div>
                <label className="block text-[#9E988E] mb-1.5">Hero Title (EN)</label>
                <input
                  value={settingsDraft.heroTitleEn}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroTitleEn: e.target.value })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
              <div>
                <label className="block text-[#9E988E] mb-1.5">Hero Заголовок (RU)</label>
                <input
                  value={settingsDraft.heroTitleRu}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroTitleRu: e.target.value })
                  }
                  className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#9E988E] mb-1.5">Satış Ofisi Ünvanı (AZ)</label>
              <input
                value={settingsDraft.officeAddressAz}
                onChange={(e) =>
                  setSettingsDraft({ ...settingsDraft, officeAddressAz: e.target.value })
                }
                className="w-full bg-[#080808] border border-white/15 px-3 py-2.5"
              />
            </div>

            <button
              type="submit"
              className="px-7 py-3 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
            >
              {t.admin.save}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
