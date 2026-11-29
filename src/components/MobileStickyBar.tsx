import React from 'react';
import { Utensils, Phone, MapPin } from 'lucide-react';
import { BranchConfig } from '../types/restaurant';
import { Translations } from '../data/i18n';

interface MobileStickyBarProps {
  t: Translations;
  branch: BranchConfig;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  t,
  branch,
}) => {
  return (
    <nav
      aria-label={t.mobileBar.menu}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFF8EF]/95 backdrop-blur-md border-t border-[#241B19]/15 px-3 py-2 shadow-lg"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href="#menu"
          className="min-h-11 px-2 py-1.5 rounded-xl bg-[#C81414] text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Utensils className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.mobileBar.menu}</span>
        </a>

        <a
          href={branch.telephoneHref}
          className="min-h-11 px-2 py-1.5 rounded-xl bg-white border border-[#241B19]/15 text-[#241B19] text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#C81414] shrink-0" aria-hidden="true" />
          <span>{t.mobileBar.call}</span>
        </a>

        <a
          href={branch.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 px-2 py-1.5 rounded-xl bg-white border border-[#241B19]/15 text-[#241B19] text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MapPin className="w-4 h-4 text-[#C81414] shrink-0" aria-hidden="true" />
          <span>{t.mobileBar.directions}</span>
        </a>
      </div>
    </nav>
  );
};
