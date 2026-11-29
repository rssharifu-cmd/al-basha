import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import { BranchConfig, Locale } from '../types/restaurant';
import { Translations } from '../data/i18n';

interface FooterProps {
  locale: Locale;
  t: Translations;
  branch: BranchConfig;
}

export const Footer: React.FC<FooterProps> = ({ locale, t, branch }) => {
  return (
    <footer className="bg-[#FFF8EF] border-t border-[#241B19]/10 pt-10 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#241B19]/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-white border border-[#241B19]/10 p-1 shrink-0 flex items-center justify-center">
              <img
                src="/assets/brand/al-basha-logo.webp"
                alt={t.hero.logoAlt}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-lg font-bold text-[#241B19]">
                {branch.name[locale]} — {branch.branchName[locale]}
              </p>
              <p className="mt-1 text-sm text-[#5C4E4A]">{t.footer.branchScope}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#5C4E4A] mb-3">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm font-medium text-[#241B19]">
              <li>
                <a href="#home" className="hover:text-[#C81414] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C81414] transition-colors">
                  {t.nav.menu}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C81414] transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#C81414] transition-colors">
                  {t.nav.location}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold text-[#5C4E4A] mb-3">
              {t.footer.contactHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#241B19]">
              <li>
                <a
                  href={branch.telephoneHref}
                  className="inline-flex items-center gap-2 font-semibold hover:text-[#C81414] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C81414]" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {branch.telephoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={branch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-[#C81414] transition-colors"
                >
                  <MapPin
                    className="w-4 h-4 text-[#C81414] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{branch.address[locale]}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5C4E4A]">
          <p>{t.footer.rights}</p>
          <p>{branch.city[locale]}</p>
        </div>
      </div>
    </footer>
  );
};
