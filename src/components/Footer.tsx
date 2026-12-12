import React, { useState } from 'react';
import { Download, Lock, Mail, MapPin, Phone, X } from 'lucide-react';
import { AvenueLogo } from './AvenueLogo';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { pickLang } from '../types/cms';
import { downloadAvenueBrochurePdf } from '../utils/brochurePdf';

export const Footer: React.FC = () => {
  const { lang, navigate, t } = useLanguage();
  const { siteContent } = useCms();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="bg-[#060606] border-t border-[#C9A15B]/20 text-[#F1E9DC]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-6">
              <AvenueLogo variant="full" slogan={t.brandSlogan.toUpperCase()} className="items-start text-left" />
              <p className="text-sm text-[#9E988E] leading-relaxed max-w-sm">
                {pickLang(siteContent, 'heroSubtitle', lang)}
              </p>
              <button
                type="button"
                onClick={() => downloadAvenueBrochurePdf(lang, siteContent)}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-[#C9A15B]/45 text-[#C9A15B] text-xs uppercase tracking-[0.18em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {t.footer.brochure}
              </button>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#C9A15B]">
                {t.footer.navigation}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F1E9DC]/75">
                {(['home', 'about', 'apartments', 'infrastructure', 'gallery'] as const).map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => navigate(id)}
                      className="hover:text-[#C9A15B] transition-colors cursor-pointer"
                    >
                      {t.nav[id]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#C9A15B]">
                {t.footer.explore}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F1E9DC]/75">
                {(['location', 'investment', 'progress', 'news', 'contact'] as const).map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => navigate(id)}
                      className="hover:text-[#C9A15B] transition-colors cursor-pointer"
                    >
                      {t.nav[id]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#C9A15B]">
                {t.footer.contactTitle}
              </h3>
              <div className="space-y-3 text-sm text-[#F1E9DC]/80">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
                  <span className="tabular-nums">{siteContent.phoneDisplay}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
                  <span>{siteContent.emailDisplay}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
                  <span>{pickLang(siteContent, 'officeAddress', lang)}</span>
                </div>
              </div>

              <div className="pt-3 flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#9E988E]">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A15B] transition-colors"
                >
                  Instagram
                </a>
                <span>·</span>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A15B] transition-colors"
                >
                  LinkedIn
                </a>
                <span>·</span>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A15B] transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Discreet Admin Row */}
          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E988E]">
            <p>
              © {new Date().getFullYear()} AVENUE RESIDENCE. {t.footer.rights}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#C9A15B] transition-colors cursor-pointer"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#C9A15B] transition-colors cursor-pointer"
              >
                {t.footer.terms}
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="inline-flex items-center gap-1.5 text-[#9E988E]/80 hover:text-[#C9A15B] transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                {t.nav.admin}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-[#151515] border border-[#C9A15B]/30 max-w-xl w-full p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-serif text-2xl text-[#F1E9DC]">
                {legalModal === 'privacy' ? t.footer.privacy : t.footer.terms}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 text-[#9E988E] hover:text-[#C9A15B] cursor-pointer"
                aria-label={t.footer.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#F1E9DC]/80 leading-relaxed">
              {legalModal === 'privacy' ? t.footer.privacyBody : t.footer.termsBody}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.18em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
              >
                {t.footer.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
