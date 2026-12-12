import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  DEFAULT_APARTMENTS,
  DEFAULT_GALLERY,
  DEFAULT_INVESTMENTS,
  DEFAULT_NEWS,
  DEFAULT_PROGRESS,
  DEFAULT_SITE_CONTENT,
} from '../data/defaults';
import type {
  Apartment,
  GalleryItem,
  InquiryRecord,
  InquiryStatus,
  InvestmentProposal,
  NewsArticle,
  ProgressMilestone,
  SiteContent,
} from '../types/cms';

const BOOTSTRAPPED_ADMIN_EMAIL = 'oqtayquliyev4@gmail.com';

interface NewInquiryInput {
  inquiryType: InquiryRecord['inquiryType'];
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  apartmentCode?: string;
  apartmentTitle?: string;
  investmentBudget?: string;
  investmentTier?: string;
  preferredDate?: string;
  language: InquiryRecord['language'];
}

interface CmsContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;

  apartments: Apartment[];
  news: NewsArticle[];
  progress: ProgressMilestone[];
  gallery: GalleryItem[];
  investments: InvestmentProposal[];
  siteContent: SiteContent;
  inquiries: InquiryRecord[];
  loadingPublic: boolean;
  loadingInquiries: boolean;

  refreshPublic: () => Promise<void>;
  refreshInquiries: () => Promise<void>;

  submitInquiry: (input: NewInquiryInput) => Promise<void>;
  updateInquiryAdmin: (id: string, status: InquiryStatus, adminNotes: string) => Promise<void>;
  deleteInquiryAdmin: (id: string) => Promise<void>;

  saveApartment: (item: Apartment, isNew: boolean) => Promise<void>;
  deleteApartment: (id: string) => Promise<void>;

  saveNews: (item: NewsArticle, isNew: boolean) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;

  saveProgress: (item: ProgressMilestone, isNew: boolean) => Promise<void>;
  deleteProgress: (id: string) => Promise<void>;

  saveGalleryItem: (item: GalleryItem, isNew: boolean) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;

  saveInvestment: (item: InvestmentProposal, isNew: boolean) => Promise<void>;
  deleteInvestment: (id: string) => Promise<void>;

  saveSiteContent: (content: SiteContent) => Promise<void>;
  seedDefaultsToFirestore: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function makeValidDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [apartments, setApartments] = useState<Apartment[]>(DEFAULT_APARTMENTS);
  const [news, setNews] = useState<NewsArticle[]>(DEFAULT_NEWS);
  const [progress, setProgress] = useState<ProgressMilestone[]>(DEFAULT_PROGRESS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [investments, setInvestments] = useState<InvestmentProposal[]>(DEFAULT_INVESTMENTS);
  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loadingPublic, setLoadingPublic] = useState(true);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setInquiries([]);
        setAuthReady(true);
        return;
      }

      if (nextUser.emailVerified && nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const snap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(snap.exists() && nextUser.emailVerified);
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const refreshPublic = useCallback(async () => {
    setLoadingPublic(true);
    try {
      const [aptSnap, newsSnap, progSnap, galSnap, invSnap, siteSnap] = await Promise.all([
        getDocs(query(collection(db, 'apartments'), limit(100))),
        getDocs(query(collection(db, 'news'), limit(50))),
        getDocs(query(collection(db, 'progress'), orderBy('sortOrder', 'asc'), limit(30))),
        getDocs(query(collection(db, 'gallery'), orderBy('sortOrder', 'asc'), limit(60))),
        getDocs(query(collection(db, 'investments'), orderBy('sortOrder', 'asc'), limit(20))),
        getDoc(doc(db, 'siteContent', 'settings')),
      ]);

      if (!aptSnap.empty) {
        setApartments(aptSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Apartment, 'id'>) })));
      }
      if (!newsSnap.empty) {
        setNews(newsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NewsArticle, 'id'>) })));
      }
      if (!progSnap.empty) {
        setProgress(
          progSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProgressMilestone, 'id'>) }))
        );
      }
      if (!galSnap.empty) {
        setGallery(galSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryItem, 'id'>) })));
      }
      if (!invSnap.empty) {
        setInvestments(
          invSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InvestmentProposal, 'id'>) }))
        );
      }
      if (siteSnap.exists()) {
        const raw = siteSnap.data();
        setSiteContent({
          phoneDisplay: raw.phoneDisplay || DEFAULT_SITE_CONTENT.phoneDisplay,
          emailDisplay: raw.emailDisplay || DEFAULT_SITE_CONTENT.emailDisplay,
          whatsappNumber: raw.whatsappNumber || DEFAULT_SITE_CONTENT.whatsappNumber,
          officeAddressAz: raw.officeAddressAz || DEFAULT_SITE_CONTENT.officeAddressAz,
          officeAddressEn: raw.officeAddressEn || DEFAULT_SITE_CONTENT.officeAddressEn,
          officeAddressRu: raw.officeAddressRu || DEFAULT_SITE_CONTENT.officeAddressRu,
          workingHoursAz: raw.workingHoursAz || DEFAULT_SITE_CONTENT.workingHoursAz,
          workingHoursEn: raw.workingHoursEn || DEFAULT_SITE_CONTENT.workingHoursEn,
          workingHoursRu: raw.workingHoursRu || DEFAULT_SITE_CONTENT.workingHoursRu,
          mapLat: typeof raw.mapLat === 'number' ? raw.mapLat : DEFAULT_SITE_CONTENT.mapLat,
          mapLng: typeof raw.mapLng === 'number' ? raw.mapLng : DEFAULT_SITE_CONTENT.mapLng,
          heroTitleAz: raw.heroTitleAz || DEFAULT_SITE_CONTENT.heroTitleAz,
          heroTitleEn: raw.heroTitleEn || DEFAULT_SITE_CONTENT.heroTitleEn,
          heroTitleRu: raw.heroTitleRu || DEFAULT_SITE_CONTENT.heroTitleRu,
          heroSubtitleAz: raw.heroSubtitleAz || DEFAULT_SITE_CONTENT.heroSubtitleAz,
          heroSubtitleEn: raw.heroSubtitleEn || DEFAULT_SITE_CONTENT.heroSubtitleEn,
          heroSubtitleRu: raw.heroSubtitleRu || DEFAULT_SITE_CONTENT.heroSubtitleRu,
        });
      }
    } catch (error) {
      console.warn('Using local demonstration dataset while Firestore initializes:', error);
    } finally {
      setLoadingPublic(false);
    }
  }, []);

  useEffect(() => {
    refreshPublic();
  }, [refreshPublic]);

  const refreshInquiries = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingInquiries(true);
    try {
      const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(200));
      const snap = await getDocs(q);
      setInquiries(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            inquiryType: data.inquiryType,
            fullName: data.fullName,
            phone: data.phone,
            email: data.email,
            subject: data.subject,
            message: data.message,
            apartmentCode: data.apartmentCode,
            apartmentTitle: data.apartmentTitle,
            investmentBudget: data.investmentBudget,
            investmentTier: data.investmentTier,
            preferredDate: data.preferredDate,
            language: data.language,
            status: data.status,
            adminNotes: data.adminNotes,
            createdAtMs: data.createdAt?.toMillis?.() ?? Date.now(),
          };
        })
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'inquiries');
    } finally {
      setLoadingInquiries(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      refreshInquiries();
    }
  }, [authReady, isAdmin, refreshInquiries]);

  const signInAdmin = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
  }, []);

  const submitInquiry = useCallback(async (input: NewInquiryInput) => {
    const id = makeValidDocId('inq');
    const payload = {
      inquiryType: input.inquiryType,
      fullName: input.fullName.trim().slice(0, 120),
      phone: input.phone.trim().slice(0, 40),
      email: (input.email || '').trim().slice(0, 160),
      subject: (input.subject || '').trim().slice(0, 160),
      message: (input.message || '').trim().slice(0, 2000),
      apartmentCode: (input.apartmentCode || '').trim().slice(0, 40),
      apartmentTitle: (input.apartmentTitle || '').trim().slice(0, 160),
      investmentBudget: (input.investmentBudget || '').trim().slice(0, 80),
      investmentTier: (input.investmentTier || '').trim().slice(0, 80),
      preferredDate: (input.preferredDate || '').trim().slice(0, 40),
      language: input.language,
      status: 'new',
      adminNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'inquiries', id), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `inquiries/${id}`);
    }
  }, []);

  const updateInquiryAdmin = useCallback(
    async (id: string, status: InquiryStatus, adminNotes: string) => {
      try {
        await updateDoc(doc(db, 'inquiries', id), {
          status,
          adminNotes: adminNotes.slice(0, 1000),
          updatedAt: serverTimestamp(),
        });
        await refreshInquiries();
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `inquiries/${id}`);
      }
    },
    [refreshInquiries]
  );

  const deleteInquiryAdmin = useCallback(
    async (id: string) => {
      try {
        await deleteDoc(doc(db, 'inquiries', id));
        await refreshInquiries();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `inquiries/${id}`);
      }
    },
    [refreshInquiries]
  );

  const saveApartment = useCallback(
    async (item: Apartment, isNew: boolean) => {
      const id = isNew ? makeValidDocId('apt') : item.id;
      const { id: _ignore, ...rest } = item;
      const fields = {
        ...rest,
        rooms: Math.round(Number(rest.rooms) || 1),
        areaSqm: Number(rest.areaSqm) || 50,
        floor: Math.round(Number(rest.floor) || 1),
        totalFloors: Math.round(Number(rest.totalFloors) || 16),
        priceAzn: Number(rest.priceAzn) || 0,
        balconySqm: Number(rest.balconySqm) || 0,
        ceilingHeight: Number(rest.ceilingHeight) || 3.3,
        updatedAt: serverTimestamp(),
      };
      try {
        const ref = doc(db, 'apartments', id);
        if (isNew) {
          await setDoc(ref, { ...fields, createdAt: serverTimestamp() });
        } else {
          const snap = await getDoc(ref);
          if (snap.exists()) {
            await updateDoc(ref, fields);
          } else {
            await setDoc(ref, { ...fields, createdAt: serverTimestamp() });
          }
        }
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `apartments/${id}`);
      }
    },
    [refreshPublic]
  );

  const deleteApartment = useCallback(
    async (id: string) => {
      try {
        await deleteDoc(doc(db, 'apartments', id));
        setApartments((prev) => prev.filter((a) => a.id !== id));
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `apartments/${id}`);
      }
    },
    [refreshPublic]
  );

  const saveNews = useCallback(
    async (item: NewsArticle, isNew: boolean) => {
      const id = isNew ? makeValidDocId('news') : item.id;
      const { id: _ignore, ...rest } = item;
      const fields = { ...rest, updatedAt: serverTimestamp() };
      try {
        const ref = doc(db, 'news', id);
        const snap = isNew ? null : await getDoc(ref);
        if (snap && snap.exists()) {
          await updateDoc(ref, fields);
        } else {
          await setDoc(ref, { ...fields, createdAt: serverTimestamp() });
        }
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `news/${id}`);
      }
    },
    [refreshPublic]
  );

  const deleteNews = useCallback(
    async (id: string) => {
      try {
        await deleteDoc(doc(db, 'news', id));
        setNews((prev) => prev.filter((n) => n.id !== id));
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `news/${id}`);
      }
    },
    [refreshPublic]
  );

  const saveProgress = useCallback(
    async (item: ProgressMilestone, isNew: boolean) => {
      const id = isNew ? makeValidDocId('prog') : item.id;
      const { id: _ignore, ...rest } = item;
      const fields = {
        ...rest,
        completionPercent: Math.max(0, Math.min(100, Number(rest.completionPercent) || 0)),
        sortOrder: Math.round(Number(rest.sortOrder) || 1),
        updatedAt: serverTimestamp(),
      };
      try {
        const ref = doc(db, 'progress', id);
        const snap = isNew ? null : await getDoc(ref);
        if (snap && snap.exists()) {
          await updateDoc(ref, fields);
        } else {
          await setDoc(ref, { ...fields, createdAt: serverTimestamp() });
        }
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `progress/${id}`);
      }
    },
    [refreshPublic]
  );

  const deleteProgress = useCallback(
    async (id: string) => {
      try {
        await deleteDoc(doc(db, 'progress', id));
        setProgress((prev) => prev.filter((p) => p.id !== id));
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `progress/${id}`);
      }
    },
    [refreshPublic]
  );

  const saveGalleryItem = useCallback(
    async (item: GalleryItem, isNew: boolean) => {
      const id = isNew ? makeValidDocId('gal') : item.id;
      const { id: _ignore, ...rest } = item;
      const fields = {
        ...rest,
        sortOrder: Math.round(Number(rest.sortOrder) || 1),
        updatedAt: serverTimestamp(),
      };
      try {
        const ref = doc(db, 'gallery', id);
        const snap = isNew ? null : await getDoc(ref);
        if (snap && snap.exists()) {
          await updateDoc(ref, fields);
        } else {
          await setDoc(ref, { ...fields, createdAt: serverTimestamp() });
        }
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `gallery/${id}`);
      }
    },
    [refreshPublic]
  );

  const deleteGalleryItem = useCallback(
    async (id: string) => {
      try {
        await deleteDoc(doc(db, 'gallery', id));
        setGallery((prev) => prev.filter((g) => g.id !== id));
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
      }
    },
    [refreshPublic]
  );

  const saveInvestment = useCallback(
    async (item: InvestmentProposal, isNew: boolean) => {
      const id = isNew ? makeValidDocId('inv') : item.id;
      const { id: _ignore, ...rest } = item;
      const fields = {
        ...rest,
        highlightsAz: rest.highlightsAz.slice(0, 8),
        highlightsEn: rest.highlightsEn.slice(0, 8),
        highlightsRu: rest.highlightsRu.slice(0, 8),
        sortOrder: Math.round(Number(rest.sortOrder) || 1),
        updatedAt: serverTimestamp(),
      };
      try {
        const ref = doc(db, 'investments', id);
        const snap = isNew ? null : await getDoc(ref);
        if (snap && snap.exists()) {
          await updateDoc(ref, fields);
        } else {
          await setDoc(ref, { ...fields, createdAt: serverTimestamp() });
        }
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `investments/${id}`);
      }
    },
    [refreshPublic]
  );

  const deleteInvestment = useCallback(
    async (id: string) => {
      try {
        await deleteDoc(doc(db, 'investments', id));
        setInvestments((prev) => prev.filter((i) => i.id !== id));
        await refreshPublic();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `investments/${id}`);
      }
    },
    [refreshPublic]
  );

  const saveSiteContent = useCallback(
    async (content: SiteContent) => {
      try {
        const ref = doc(db, 'siteContent', 'settings');
        const payload = {
          ...content,
          mapLat: Number(content.mapLat) || DEFAULT_SITE_CONTENT.mapLat,
          mapLng: Number(content.mapLng) || DEFAULT_SITE_CONTENT.mapLng,
          updatedAt: serverTimestamp(),
        };
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, payload);
        } else {
          await setDoc(ref, payload);
        }
        setSiteContent(content);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'siteContent/settings');
      }
    },
    []
  );

  const seedDefaultsToFirestore = useCallback(async () => {
    for (const apt of DEFAULT_APARTMENTS) {
      await saveApartment(apt, false);
    }
    for (const art of DEFAULT_NEWS) {
      await saveNews(art, false);
    }
    for (const ms of DEFAULT_PROGRESS) {
      await saveProgress(ms, false);
    }
    for (const g of DEFAULT_GALLERY) {
      await saveGalleryItem(g, false);
    }
    for (const inv of DEFAULT_INVESTMENTS) {
      await saveInvestment(inv, false);
    }
    await saveSiteContent(DEFAULT_SITE_CONTENT);
    await refreshPublic();
  }, [
    refreshPublic,
    saveApartment,
    saveGalleryItem,
    saveInvestment,
    saveNews,
    saveProgress,
    saveSiteContent,
  ]);

  return (
    <CmsContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        signInAdmin,
        signOutAdmin,
        apartments,
        news,
        progress,
        gallery,
        investments,
        siteContent,
        inquiries,
        loadingPublic,
        loadingInquiries,
        refreshPublic,
        refreshInquiries,
        submitInquiry,
        updateInquiryAdmin,
        deleteInquiryAdmin,
        saveApartment,
        deleteApartment,
        saveNews,
        deleteNews,
        saveProgress,
        deleteProgress,
        saveGalleryItem,
        deleteGalleryItem,
        saveInvestment,
        deleteInvestment,
        saveSiteContent,
        seedDefaultsToFirestore,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within CmsProvider');
  }
  return ctx;
}
