import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Check, Info } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useLanguage } from '../context/LanguageContext';
import { pickLang, pickLangList } from '../types/cms';

export const InvestmentPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { investments, submitInquiry } = useCms();

  // Interactive transparent Investment Calculator state (user-entered assumptions)
  const [initialInvestment, setInitialInvestment] = useState(160000);
  const [areaSqm, setAreaSqm] = useState(110);
  const [purchasePrice, setPurchasePrice] = useState(440000);
  const [monthlyRent, setMonthlyRent] = useState(2600);
  const [years, setYears] = useState(5);

  const calc = useMemo(() => {
    const safePrice = Math.max(1, purchasePrice);
    const safeArea = Math.max(1, areaSqm);
    const annualRent = Math.max(0, monthlyRent) * 12;
    const grossYieldPct = (annualRent / safePrice) * 100;
    const totalRent = annualRent * Math.max(1, years);
    const pricePerSqm = safePrice / safeArea;
    const totalSimplePosition = safePrice + totalRent;
    return {
      annualRent,
      grossYieldPct,
      totalRent,
      pricePerSqm,
      totalSimplePosition,
      initialSharePct: Math.min(100, (Math.max(0, initialInvestment) / safePrice) * 100),
    };
  }, [initialInvestment, areaSqm, purchasePrice, monthlyRent, years]);

  // Investor Inquiry Form
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [proposal, setProposal] = useState('individual');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelectProposal = (tierKey: string) => {
    setProposal(tierKey);
    const el = document.getElementById('investor-form');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (fullName.trim().length < 2 || phone.trim().length < 6) {
      setErrorMsg('Zəhmət olmasa ad, soyad və telefon nömrənizi düzgün daxil edin.');
      return;
    }
    setSubmitting(true);
    try {
      await submitInquiry({
        inquiryType: 'investment',
        fullName,
        phone,
        email,
        subject: `Investment Inquiry: ${proposal}`,
        message: notes,
        investmentBudget: budget,
        investmentTier: proposal,
        language: lang,
      });
      setSubmitted(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setBudget('');
      setNotes('');
    } catch {
      setErrorMsg('Müraciət göndərilərkən xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#080808] text-[#F1E9DC] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
            {t.investment.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#F1E9DC]">
            {t.investment.heading}
          </h1>
          <p className="text-base text-[#9E988E] leading-relaxed">{t.investment.subtitle}</p>
        </div>

        {/* Why Avenue Residence */}
        <section className="mt-16 pt-12 border-t border-white/10">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F1E9DC] mb-10">
            {t.investment.whyHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.investment.whyItems.map((item, idx) => (
              <div key={item.title} className="bg-[#111111] border border-white/10 p-7 space-y-3">
                <span className="font-mono text-xs text-[#C9A15B]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-2xl text-[#F1E9DC]">{item.title}</h3>
                <p className="text-sm text-[#9E988E] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4 Editable Investment Proposal Formats */}
        <section className="mt-20 pt-14 border-t border-white/10">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F1E9DC] mb-10">
            {t.investment.proposalsHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {investments.map((inv, idx) => (
              <article
                key={inv.id}
                className="bg-[#111111] border border-white/10 hover:border-[#C9A15B]/50 transition-colors p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#C9A15B]">
                      0{idx + 1} · {inv.minUnitsNote}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-[#F1E9DC]">
                    {pickLang(inv, 'title', lang)}
                  </h3>
                  <p className="text-sm text-[#C9A15B]/90">{pickLang(inv, 'subtitle', lang)}</p>
                  <p className="text-sm text-[#9E988E] leading-relaxed">
                    {pickLang(inv, 'summary', lang)}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-white/10 text-sm text-[#F1E9DC]/80">
                    {pickLangList(inv, 'highlights', lang).map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectProposal(inv.tierKey)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C9A15B] hover:text-[#E6C78B] cursor-pointer self-start"
                >
                  {t.investment.selectProposal}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Transparent Investment Calculator */}
        <section className="mt-20 bg-[#111111] border border-[#C9A15B]/30 p-7 sm:p-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#C9A15B]">
                <Calculator className="w-3.5 h-3.5" />
                <span>AVENUE RESIDENCE</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#F1E9DC]">
                {t.investment.calcHeading}
              </h2>
              <p className="mt-2 text-sm text-[#9E988E]">{t.investment.calcSubtitle}</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Inputs */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <label className="text-[#F1E9DC]/85">{t.investment.inputPrice}</label>
                  <span className="font-mono text-[#C9A15B] tabular-nums">
                    {purchasePrice.toLocaleString('en-US')} AZN
                  </span>
                </div>
                <input
                  type="number"
                  min={50000}
                  step={10000}
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(Number(e.target.value) || 0)}
                  className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#C9A15B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#F1E9DC]/85 mb-2">
                    {t.investment.inputInitial}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    value={initialInvestment}
                    onChange={(e) => setInitialInvestment(Number(e.target.value) || 0)}
                    className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#C9A15B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#F1E9DC]/85 mb-2">
                    {t.investment.inputArea}
                  </label>
                  <input
                    type="number"
                    min={30}
                    max={1000}
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(Number(e.target.value) || 1)}
                    className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#C9A15B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#F1E9DC]/85 mb-2">
                    {t.investment.inputMonthlyRent}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={monthlyRent}
                    onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
                    className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#C9A15B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#F1E9DC]/85 mb-2">
                    {t.investment.inputYears}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full accent-[#C9A15B] mt-2"
                  />
                  <div className="flex justify-between text-xs text-[#9E988E] font-mono tabular-nums mt-1">
                    <span>1</span>
                    <span className="text-[#C9A15B] font-semibold">{years}</span>
                    <span>15</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Transparent Outputs */}
            <div className="lg:col-span-6 bg-[#0A0A0A] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A15B]">
                  {t.investment.outScenarioLabel}
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 tabular-nums">
                  <div className="border-t border-white/10 pt-4">
                    <span className="block text-xs text-[#9E988E]">
                      {t.investment.outAnnualRent}
                    </span>
                    <span className="mt-1 block font-serif text-3xl text-[#F1E9DC]">
                      {Math.round(calc.annualRent).toLocaleString('en-US')} AZN
                    </span>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <span className="block text-xs text-[#9E988E]">
                      {t.investment.outAnnualYield}
                    </span>
                    <span className="mt-1 block font-serif text-3xl text-[#C9A15B]">
                      {calc.grossYieldPct.toFixed(2)}%
                    </span>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <span className="block text-xs text-[#9E988E]">
                      {t.investment.outTotalRent} ({years})
                    </span>
                    <span className="mt-1 block font-serif text-3xl text-[#F1E9DC]">
                      {Math.round(calc.totalRent).toLocaleString('en-US')} AZN
                    </span>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <span className="block text-xs text-[#9E988E]">
                      {t.investment.outPricePerSqm}
                    </span>
                    <span className="mt-1 block font-serif text-3xl text-[#F1E9DC]">
                      {Math.round(calc.pricePerSqm).toLocaleString('en-US')} AZN
                    </span>
                  </div>
                </div>

                {/* Simple visual equity/rent bar */}
                <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                  <div className="flex justify-between text-xs text-[#9E988E] tabular-nums">
                    <span>Initial Payment Ratio</span>
                    <span className="text-[#C9A15B]">{calc.initialSharePct.toFixed(0)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#C9A15B] transition-all duration-300"
                      style={{ width: `${calc.initialSharePct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-[11px] text-[#9E988E] leading-relaxed pt-4 border-t border-white/10">
                <Info className="w-4 h-4 text-[#C9A15B] shrink-0 mt-0.5" />
                <span>{t.investment.calcDisclaimer}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Investor Inquiry Form */}
        <section
          id="investor-form"
          className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A15B]">
              INVESTOR DESK
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F1E9DC]">
              {t.investment.formHeading}
            </h2>
            <p className="text-sm text-[#9E988E] leading-relaxed">{t.investment.formSubtitle}</p>
          </div>

          <div className="lg:col-span-7 bg-[#111111] border border-white/10 p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 mx-auto border border-[#C9A15B] flex items-center justify-center text-[#C9A15B]">
                  <Check className="w-6 h-6" />
                </div>
                <p className="font-serif text-2xl text-[#F1E9DC]">
                  {t.investment.submittedSuccess}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                      {t.investment.fieldName} *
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
                      {t.investment.fieldPhone} *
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
                      {t.investment.fieldEmail}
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
                      {t.investment.fieldBudget}
                    </label>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="300,000 - 1,000,000 AZN"
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                    {t.investment.fieldProposal}
                  </label>
                  <select
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                  >
                    {investments.map((inv) => (
                      <option key={inv.id} value={inv.tierKey}>
                        {pickLang(inv, 'title', lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#9E988E] mb-2">
                    {t.investment.fieldNotes}
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F1E9DC] focus:border-[#C9A15B] focus:outline-none"
                  />
                </div>

                {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-4 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E6C78B] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? t.contact.submitting : t.investment.ctaSubmit}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
