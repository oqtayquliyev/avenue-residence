import React, { useEffect, useState } from 'react';
import { APIProvider, AdvancedMarker, Map as GoogleMap } from '@vis.gl/react-google-maps';
import {
  Check,
  Clock,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { pickLang, type InquiryType } from '../types/cms';
import { downloadAvenueBrochurePdf } from '../utils/brochurePdf';

export const ContactPage: React.FC = () => {
  const { lang, t, inquiryPrefill, setInquiryPrefill } = useLanguage();
  const { siteContent, submitInquiry } = useCms();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const [inquiryType, setInquiryType] = useState<InquiryType>('general');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (inquiryPrefill) {
      setInquiryType(inquiryPrefill.inquiryType);
      if (inquiryPrefill.subject) {
        setSubject(inquiryPrefill.subject);
      }
      if (inquiryPrefill.apartmentTitle) {
        setMessage((prev) =>
          prev || `${inquiryPrefill.apartmentTitle}`
        );
      }
    }
  }, [inquiryPrefill]);

  const applyQuickPreset = (type: InquiryType, label: string) => {
    setInquiryType(type);
    setSubject(label);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (fullName.trim().length < 2 || phone.trim().length < 6) {
      setErrorMsg('Zəhmət olmasa ad, soyad və telefon nömrənizi daxil edin.');
      return;
    }
    setSubmitting(true);
    try {
      await submitInquiry({
        inquiryType,
        fullName,
        phone,
        email,
        subject: subject || t.contact.heading,
        message,
        apartmentCode: inquiryPrefill?.apartmentCode || '',
        apartmentTitle: inquiryPrefill?.apartmentTitle || '',
        investmentTier: inquiryPrefill?.investmentTier || '',
        preferredDate,
        language: lang,
      });
      setSubmitted(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setPreferredDate('');
      setMessage('');
      setInquiryPrefill(null);
    } catch {
      setErrorMsg('Müraciət göndərilmədi. Zəhmət olmasa yenidən cəhd edin.');
    } finally {
      setSubmitting(false);
    }
  };

  const cleanWa = siteContent.whatsappNumber.replace(/[^0-9]/g, '') || '994500000000';

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
            {t.contact.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">{t.contact.heading}</h1>
          <p className="text-base text-[#9E988E] leading-relaxed">{t.contact.subtitle}</p>
        </div>

        {/* Quick Contextual Inquiry Presets */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {[
            { type: 'apartment' as InquiryType, label: t.contact.quickApartment },
            { type: 'price_quote' as InquiryType, label: t.contact.quickQuote },
            { type: 'investment' as InquiryType, label: t.contact.quickInvestment },
            { type: 'callback' as InquiryType, label: t.contact.quickCallback },
          ].map((preset) => (
            <button
              key={preset.type}
              type="button"
              onClick={() => applyQuickPreset(preset.type, preset.label)}
              className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                inquiryType === preset.type
                  ? 'bg-[#C9A15B] border-[#C9A15B] text-[#080808] font-semibold'
                  : 'border-white/15 text-[#F1E9DC]/80 hover:border-[#C9A15B]/60'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/10 p-7 sm:p-10">
            {inquiryPrefill?.apartmentTitle && !submitted && (
              <div className="mb-6 bg-[#171717] border border-[#C9A15B]/45 px-4 py-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="uppercase tracking-[0.16em] text-[#C9A15B] block">
                    {t.contact.contextBanner}
                  </span>
                  <span className="text-[#F1E9DC]">{inquiryPrefill.apartmentTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInquiryPrefill(null)}
                  className="text-[#9E988E] hover:text-[#F1E9DC] p-1 cursor-pointer"
                  aria-label={t.contact.clearContext}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {submitted ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-12 h-12 mx-auto border border-[#C9A15B] flex items-center justify-center text-[#C9A15B]">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-3xl text-[#F1E9DC]">{t.contact.successTitle}</h2>
                <p className="text-sm text-[#9E988E] max-w-md mx-auto">{t.contact.successBody}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.2em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                      {t.contact.fieldName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                      {t.contact.fieldPhone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                      {t.contact.fieldEmail}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                      {t.contact.fieldDate}
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                    {t.contact.fieldSubject}
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                    {t.contact.fieldMessage}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                  />
                </div>

                {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-4 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E6C78B] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? t.contact.submitting : t.contact.ctaSubmit}
                </button>
              </form>
            )}
          </div>

          {/* Right Contact Channels + Compact Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#111111] border border-white/10 p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#C9A15B] shrink-0 mt-1" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    {t.contact.infoPhone}
                  </span>
                  <span className="text-sm text-[#F1E9DC] tabular-nums">
                    {siteContent.phoneDisplay}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#C9A15B] shrink-0 mt-1" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    {t.contact.infoEmail}
                  </span>
                  <span className="text-sm text-[#F1E9DC]">{siteContent.emailDisplay}</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#C9A15B] shrink-0 mt-1" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    {t.contact.infoOffice}
                  </span>
                  <span className="text-sm text-[#F1E9DC]">
                    {pickLang(siteContent, 'officeAddress', lang)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#C9A15B] shrink-0 mt-1" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E988E]">
                    {t.contact.infoHours}
                  </span>
                  <span className="text-sm text-[#F1E9DC]">
                    {pickLang(siteContent, 'workingHours', lang)}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${cleanWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.16em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.contact.whatsappCta}
                </a>
                <button
                  type="button"
                  onClick={() => downloadAvenueBrochurePdf(lang, siteContent)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 border border-white/20 text-[#F1E9DC]/85 text-xs uppercase tracking-[0.16em] hover:border-[#C9A15B]/60 hover:text-[#C9A15B] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  {t.footer.brochure}
                </button>
              </div>
            </div>

            {apiKey && (
              <div className="border border-[#C9A15B]/25 h-[280px] w-full overflow-hidden">
                <APIProvider apiKey={apiKey} language={lang} region="AZ">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={{ lat: siteContent.mapLat, lng: siteContent.mapLng }}
                    defaultZoom={14}
                    colorScheme="DARK"
                    disableDefaultUI
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <AdvancedMarker
                      position={{ lat: siteContent.mapLat, lng: siteContent.mapLng }}
                      title="AVENUE RESIDENCE"
                    >
                      <div className="bg-[#080808] border-2 border-[#C9A15B] px-2.5 py-1 text-[10px] font-display-track text-[#C9A15B]">
                        AVENUE RESIDENCE
                      </div>
                    </AdvancedMarker>
                  </GoogleMap>
                </APIProvider>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
