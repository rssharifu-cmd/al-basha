import React from 'react';
import { MapPin, Phone, ArrowLeft, ArrowRight } from 'lucide-react';
import { BranchConfig, Locale } from '../types/restaurant';
import { Translations } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  locale: Locale;
  t: Translations;
  branch: BranchConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locale,
  t,
  branch,
}) => {
  const DirectionArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-24 border-b border-[#241B19]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Narrative & Action Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-white border border-[#241B19]/10 p-1.5 shrink-0 shadow-sm flex items-center justify-center">
                <img
                  src="/assets/brand/al-basha-logo.webp"
                  alt={t.hero.logoAlt}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#C81414]">
                  {branch.branchName[locale]}
                </p>
                <p className="text-xs sm:text-sm text-[#5C4E4A] mt-0.5">
                  {t.hero.branchTag}
                </p>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#241B19] leading-[1.15] text-balance">
              {t.hero.title}
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#5C4E4A] leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="min-h-12 px-6 py-3 rounded-xl bg-[#C81414] text-white font-semibold text-sm sm:text-base hover:bg-[#9E0F0F] transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>{t.hero.viewMenu}</span>
                <DirectionArrow className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={branch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-6 py-3 rounded-xl bg-white text-[#241B19] border border-[#241B19]/20 font-semibold text-sm sm:text-base hover:border-[#C81414] hover:text-[#C81414] transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#C81414]" aria-hidden="true" />
                <span>{t.hero.getDirections}</span>
              </a>
            </div>

            {/* Quiet Verified Branch Metadata */}
            <div className="mt-8 pt-6 border-t border-[#241B19]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#5C4E4A]">
              <a
                href={branch.telephoneHref}
                className="inline-flex items-center gap-2 font-semibold text-[#241B19] hover:text-[#C81414] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C81414]" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {branch.telephoneDisplay}
                </span>
              </a>
              <span aria-hidden="true" className="text-[#241B19]/30">
                ·
              </span>
              <span>
                {branch.openingHours[0].days[locale]}{' '}
                <span dir="ltr" className="tabular-nums font-medium text-[#241B19]">
                  11:00 – 01:00
                </span>
              </span>
              <span aria-hidden="true" className="text-[#241B19]/30">
                ·
              </span>
              <span>{branch.services.map((s) => s[locale]).join(' / ')}</span>
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#241B19]/10 bg-[#241B19] aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <ResilientImage
                src="/assets/brand/al-basha-cover.webp"
                alt={t.hero.coverAlt}
                sourceUrl="https://images.deliveryhero.io/image/hungerstation/restaurant/android_cover_photo/600b99525de584dc25757248258e68af.jpg?quality=75&webp=true&width=1440"
                locale={locale}
                loading="eager"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
              {/* Yellow subtle top accent bar echoing the brand palette */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-[#FACC15]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
