import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { siteContent } = useCms();
  const { t, page } = useLanguage();

  if (page === 'admin') return null;

  const cleanNum = siteContent.whatsappNumber.replace(/[^0-9]/g, '') || '994500000000';
  const text = encodeURIComponent('Salam, Avenue Residence layihəsi haqqında ətraflı məlumat almaq istərdim.');

  return (
    <a
      href={`https://wa.me/${cleanNum}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.contact.whatsappCta}
      title={t.contact.whatsappCta}
      className="fixed bottom-6 left-5 z-30 inline-flex items-center gap-2.5 bg-[#121212] border border-[#C9A15B]/45 px-4 py-3 text-[#F1E9DC] hover:border-[#C9A15B] hover:text-[#C9A15B] transition-colors shadow-2xl"
    >
      <MessageCircle className="w-4 h-4 text-[#C9A15B]" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em]">WhatsApp</span>
    </a>
  );
};
