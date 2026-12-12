export type Lang = 'az' | 'en' | 'ru';

export type PageId =
  | 'home'
  | 'about'
  | 'apartments'
  | 'infrastructure'
  | 'gallery'
  | 'location'
  | 'investment'
  | 'progress'
  | 'news'
  | 'contact'
  | 'admin';

export type ApartmentCategory = 'studio' | 'residence' | 'duplex' | 'penthouse';
export type ApartmentStatus = 'available' | 'reserved' | 'sold';

export interface Apartment {
  id: string;
  code: string;
  category: ApartmentCategory;
  rooms: number;
  areaSqm: number;
  floor: number;
  totalFloors: number;
  priceAzn: number;
  status: ApartmentStatus;
  tower: string;
  exposure: string;
  balconySqm: number;
  ceilingHeight: number;
  titleAz: string;
  titleEn: string;
  titleRu: string;
  descriptionAz: string;
  descriptionEn: string;
  descriptionRu: string;
  imageUrl: string;
  floorPlanUrl: string;
  isDemo: boolean;
  featured: boolean;
}

export type NewsCategory = 'project' | 'architecture' | 'investment' | 'events' | 'announcements';

export interface NewsArticle {
  id: string;
  category: NewsCategory;
  titleAz: string;
  titleEn: string;
  titleRu: string;
  summaryAz: string;
  summaryEn: string;
  summaryRu: string;
  bodyAz: string;
  bodyEn: string;
  bodyRu: string;
  coverImage: string;
  publishedLabel: string;
  author: string;
}

export type ProgressStatus = 'completed' | 'in_progress' | 'upcoming';

export interface ProgressMilestone {
  id: string;
  stageCode: string;
  dateLabel: string;
  completionPercent: number;
  status: ProgressStatus;
  titleAz: string;
  titleEn: string;
  titleRu: string;
  descriptionAz: string;
  descriptionEn: string;
  descriptionRu: string;
  imageUrl: string;
  sortOrder: number;
}

export type GalleryCategory =
  | 'exterior'
  | 'details'
  | 'territory'
  | 'landscape'
  | 'interior'
  | 'aerial';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  titleAz: string;
  titleEn: string;
  titleRu: string;
  captionAz: string;
  captionEn: string;
  captionRu: string;
  imageUrl: string;
  aspect: 'wide' | 'portrait' | 'square';
  sortOrder: number;
}

export type InvestmentTierKey = 'individual' | 'multi_unit' | 'partnership' | 'corporate';

export interface InvestmentProposal {
  id: string;
  tierKey: InvestmentTierKey;
  titleAz: string;
  titleEn: string;
  titleRu: string;
  subtitleAz: string;
  subtitleEn: string;
  subtitleRu: string;
  summaryAz: string;
  summaryEn: string;
  summaryRu: string;
  highlightsAz: string[];
  highlightsEn: string[];
  highlightsRu: string[];
  minUnitsNote: string;
  sortOrder: number;
}

export type InquiryType =
  | 'general'
  | 'apartment'
  | 'price_quote'
  | 'investment'
  | 'callback'
  | 'viewing';

export type InquiryStatus = 'new' | 'contacted' | 'closed';

export interface InquiryRecord {
  id: string;
  inquiryType: InquiryType;
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  apartmentCode: string;
  apartmentTitle: string;
  investmentBudget: string;
  investmentTier: string;
  preferredDate: string;
  language: Lang;
  status: InquiryStatus;
  adminNotes: string;
  createdAtMs?: number;
}

export interface SiteContent {
  phoneDisplay: string;
  emailDisplay: string;
  whatsappNumber: string;
  officeAddressAz: string;
  officeAddressEn: string;
  officeAddressRu: string;
  workingHoursAz: string;
  workingHoursEn: string;
  workingHoursRu: string;
  mapLat: number;
  mapLng: number;
  heroTitleAz: string;
  heroTitleEn: string;
  heroTitleRu: string;
  heroSubtitleAz: string;
  heroSubtitleEn: string;
  heroSubtitleRu: string;
}

export interface InquiryContextPrefill {
  inquiryType: InquiryType;
  apartmentCode?: string;
  apartmentTitle?: string;
  investmentTier?: string;
  subject?: string;
}

export function pickLang<T extends Record<string, any>>(
  item: T,
  baseKey: string,
  lang: Lang
): string {
  const suffix = lang === 'az' ? 'Az' : lang === 'en' ? 'En' : 'Ru';
  return (item[`${baseKey}${suffix}`] as string) || (item[`${baseKey}Az`] as string) || '';
}

export function pickLangList<T extends Record<string, any>>(
  item: T,
  baseKey: string,
  lang: Lang
): string[] {
  const suffix = lang === 'az' ? 'Az' : lang === 'en' ? 'En' : 'Ru';
  const val = item[`${baseKey}${suffix}`];
  return Array.isArray(val) ? val : [];
}
