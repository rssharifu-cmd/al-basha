import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Locale, MenuCategory, MenuCategoryId, MenuItem } from '../types/restaurant';
import { Translations } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface FeaturedSectionProps {
  locale: Locale;
  t: Translations;
  categories: MenuCategory[];
  items: MenuItem[];
  showReferencePrices: boolean;
  onSelectCategory: (categoryId: MenuCategoryId) => void;
  onSelectItem: (item: MenuItem) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  locale,
  t,
  categories,
  items,
  showReferencePrices,
  onSelectCategory,
  onSelectItem,
}) => {
  const DirectionArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  const featuredItems = items.filter((item) => item.featured);
  const familyMeals = items.filter((item) => item.familyHighlight);

  const countByCategory = (categoryId: MenuCategoryId) =>
    items.filter((i) => i.categoryId === categoryId).length;

  const getCategoryName = (categoryId: MenuCategoryId) =>
    categories.find((c) => c.id === categoryId)?.name[locale] ?? '';

  return (
    <div className="divide-y divide-[#241B19]/10">
      {/* 1. Featured Signature Dishes */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#C81414]">
                {t.featured.kicker}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#241B19] text-balance">
                {t.featured.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5C4E4A] max-w-2xl">
                {t.featured.subtitle}
              </p>
            </div>
            <a
              href="#menu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81414] hover:text-[#9E0F0F] whitespace-nowrap shrink-0"
            >
              <span>{t.featured.exploreAll}</span>
              <DirectionArrow className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {featuredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className="group text-start bg-white rounded-2xl border border-[#241B19]/10 overflow-hidden hover:border-[#C81414]/50 transition-all duration-200 hover:-translate-y-0.5 flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4EADC]">
                  <ResilientImage
                    src={item.imagePath}
                    alt={item.name[locale]}
                    sourceUrl={item.sourceUrl}
                    locale={locale}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-xs text-[#5C4E4A]">
                      {getCategoryName(item.categoryId)}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#241B19] group-hover:text-[#C81414] transition-colors">
                      {item.name[locale]}
                    </h3>
                  </div>
                  {showReferencePrices && (
                    <p className="text-sm font-bold text-[#C81414] tabular-nums">
                      {item.referencePriceSar} {t.menu.sarCurrency}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Visual Categories Grid (All 10 Categories) */}
      <section className="py-14 sm:py-18 bg-[#FAF1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#241B19] text-balance">
              {t.featured.categoriesTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C4E4A]">
              {t.featured.categoriesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href="#menu"
                onClick={() => onSelectCategory(cat.id)}
                className="group bg-white rounded-xl border border-[#241B19]/10 p-3 hover:border-[#C81414] transition-all duration-150 flex flex-col gap-3"
              >
                <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F4EADC]">
                  <ResilientImage
                    src={cat.featuredImage}
                    alt={cat.name[locale]}
                    locale={locale}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="px-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#241B19] group-hover:text-[#C81414] transition-colors">
                    {cat.name[locale]}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5C4E4A] tabular-nums">
                    {countByCategory(cat.id)} {t.featured.itemsCount}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Family Meals Spotlight */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#C81414]">
                {t.featured.familyKicker}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#241B19] text-balance">
                {t.featured.familyTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5C4E4A] max-w-2xl">
                {t.featured.familySubtitle}
              </p>
            </div>
            <a
              href="#menu"
              onClick={() => onSelectCategory('family-meals')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81414] hover:text-[#9E0F0F] whitespace-nowrap shrink-0"
            >
              <span>{t.featured.viewInMenu}</span>
              <DirectionArrow className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {familyMeals.map((meal) => (
              <button
                key={meal.id}
                type="button"
                onClick={() => onSelectItem(meal)}
                className="group text-start bg-white rounded-2xl border border-[#241B19]/10 overflow-hidden hover:border-[#C81414]/50 transition-all duration-200 grid grid-cols-1 sm:grid-cols-12 items-stretch cursor-pointer"
              >
                <div className="sm:col-span-6 aspect-[4/3] sm:aspect-auto sm:min-h-[220px] overflow-hidden bg-[#F4EADC]">
                  <ResilientImage
                    src={meal.imagePath}
                    alt={meal.name[locale]}
                    sourceUrl={meal.sourceUrl}
                    locale={locale}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="sm:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#5C4E4A]">
                      {getCategoryName(meal.categoryId)}
                    </p>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#241B19] group-hover:text-[#C81414] transition-colors">
                      {meal.name[locale]}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#5C4E4A]">
                      {locale === 'ar'
                        ? meal.name.en
                        : meal.name.ar}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#241B19]/10">
                    {showReferencePrices ? (
                      <span className="text-base font-bold text-[#C81414] tabular-nums">
                        {meal.referencePriceSar} {t.menu.sarCurrency}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-[#5C4E4A]">
                        {t.menu.availableLabel}
                      </span>
                    )}
                    <span className="text-xs font-semibold text-[#C81414] inline-flex items-center gap-1">
                      <span>{t.featured.viewInMenu}</span>
                      <DirectionArrow className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
