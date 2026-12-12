import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AvenueLogo } from './AvenueLogo';
import { useLanguage } from '../context/LanguageContext';
import type { Lang, PageId } from '../types/cms';

export const Navbar: React.FC = () => {
  const { lang, setLang, page, navigate, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'apartments', label: t.nav.apartments },
    { id: 'infrastructure', label: t.nav.infrastructure },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'location', label: t.nav.location },
    { id: 'investment', label: t.nav.investment },
    { id: 'news', label: t.nav.news },
    { id: 'contact', label: t.nav.contact },
  ];

  const langs: Lang[] = ['az', 'en', 'ru'];

  const handleNav = (id: PageId) => {
    setMobileOpen(false);
    navigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || page !== 'home'
            ? 'bg-[#080808]/95 border-b border-[#C9A15B]/20 py-3'
            : 'bg-gradient-to-b from-[#080808]/85 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="cursor-pointer focus:outline-none"
            aria-label="Avenue Residence Home"
          >
            <AvenueLogo variant="compact" />
          </button>

          {/* Desktop Navigation — single-line, disciplined spacing */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-6" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative text-[12px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer ${
                    active
                      ? 'text-[#C9A15B]'
                      : 'text-[#F1E9DC]/80 hover:text-[#F1E9DC]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A15B]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <div
              className="flex items-center border border-[#C9A15B]/25 bg-[#0D0D0D]"
              role="group"
              aria-label="Language switcher"
            >
              {langs.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 text-[11px] uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === code
                      ? 'bg-[#C9A15B] text-[#080808] font-semibold'
                      : 'text-[#F1E9DC]/70 hover:text-[#C9A15B]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Primary Contact CTA */}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hidden sm:inline-flex items-center px-4 py-2 border border-[#C9A15B] text-[#C9A15B] text-[11px] uppercase tracking-[0.18em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.ctaContact}
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 border border-[#C9A15B]/30 text-[#F1E9DC] hover:text-[#C9A15B] cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Luxury Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#080808] flex flex-col justify-between p-6 overflow-y-auto xl:hidden">
          <div className="flex items-center justify-between pb-6 border-b border-[#C9A15B]/20">
            <AvenueLogo variant="compact" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 border border-[#C9A15B]/30 text-[#F1E9DC] cursor-pointer"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="py-8 flex flex-col gap-4">
            {[...navItems, { id: 'progress' as PageId, label: t.nav.progress }].map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex items-baseline gap-4 text-left py-1.5 border-b border-white/5 cursor-pointer ${
                  page === item.id ? 'text-[#C9A15B]' : 'text-[#F1E9DC]'
                }`}
              >
                <span className="font-mono text-xs text-[#C9A15B]/60">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-serif text-2xl">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#C9A15B]/20 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full py-3.5 bg-[#C9A15B] text-[#080808] text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
            >
              {t.nav.ctaContact}
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="w-full py-2.5 text-xs uppercase tracking-[0.2em] text-[#9E988E] hover:text-[#C9A15B] cursor-pointer"
            >
              {t.nav.admin}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
