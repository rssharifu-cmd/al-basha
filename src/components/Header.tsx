import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Locale } from '../types/restaurant';
import { Translations } from '../data/i18n';

interface HeaderProps {
  locale: Locale;
  t: Translations;
  brandName: string;
  onToggleLocale: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  locale,
  t,
  brandName,
  onToggleLocale,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#menu', label: t.nav.menu },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#location', label: t.nav.location },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8EF]/95 backdrop-blur-md border-b border-[#241B19]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Mark (logo on clean light surface + single-line restaurant name) */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2"
        >
          <span className="w-10 h-10 rounded-lg bg-white border border-[#241B19]/10 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/assets/brand/al-basha-logo.webp"
              alt={t.hero.logoAlt}
              className="w-9 h-9 object-contain"
            />
          </span>
          <span className="text-lg font-bold tracking-tight text-[#241B19] whitespace-nowrap">
            {brandName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-semibold text-[#5C4E4A]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#C81414] transition-colors duration-150 border-b-2 border-transparent hover:border-[#C81414]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Toggle + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={t.nav.langToggleAria}
            className="min-h-10 px-4 py-2 rounded-lg text-xs font-bold tracking-wide bg-white text-[#241B19] border border-[#241B19]/15 hover:border-[#C81414] hover:text-[#C81414] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.langLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            className="md:hidden min-h-10 min-w-10 p-2 rounded-lg bg-white border border-[#241B19]/15 text-[#241B19] hover:text-[#C81414] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#241B19]/10 bg-[#FFF8EF]">
          <nav
            aria-label={locale === 'ar' ? 'تنقل الجوال' : 'Mobile navigation'}
            className="px-4 py-3 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-11 px-3 py-2.5 rounded-lg text-base font-semibold text-[#241B19] hover:bg-[#F4EADC] hover:text-[#C81414] transition-colors flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
