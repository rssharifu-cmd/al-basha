import React, { useMemo, useRef } from 'react';
import { Search, X, Eye, EyeOff } from 'lucide-react';
import {
  Locale,
  MenuCategory,
  MenuCategoryId,
  MenuItem,
} from '../types/restaurant';
import { Translations } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  locale: Locale;
  t: Translations;
  categories: MenuCategory[];
  items: MenuItem[];
  activeCategory: MenuCategoryId | 'all';
  searchQuery: string;
  showReferencePrices: boolean;
  onCategoryChange: (cat: MenuCategoryId | 'all') => void;
  onSearchChange: (q: string) => void;
  onToggleReferencePrices: () => void;
  onSelectItem: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  locale,
  t,
  categories,
  items,
  activeCategory,
  searchQuery,
  showReferencePrices,
  onCategoryChange,
  onSearchChange,
  onToggleReferencePrices,
  onSelectItem,
}) => {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const categoryTabs: { id: MenuCategoryId | 'all'; label: string }[] = useMemo(
    () => [
      { id: 'all', label: t.menu.allCategories },
      ...categories.map((c) => ({ id: c.id, label: c.name[locale] })),
    ],
    [categories, locale, t.menu.allCategories]
  );

  const getCategoryName = (catId: MenuCategoryId) =>
    categories.find((c) => c.id === catId)?.name[locale] ?? '';

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const cat = categories.find((c) => c.id === item.categoryId);
      const haystack = [
        item.name.ar,
        item.name.en,
        cat?.name.ar ?? '',
        cat?.name.en ?? '',
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [items, categories, activeCategory, normalizedQuery]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const isRtl = locale === 'ar';
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

    let targetIndex: number | null = null;
    if (e.key === nextKey) {
      targetIndex = (index + 1) % categoryTabs.length;
    } else if (e.key === prevKey) {
      targetIndex = (index - 1 + categoryTabs.length) % categoryTabs.length;
    } else if (e.key === 'Home') {
      targetIndex = 0;
    } else if (e.key === 'End') {
      targetIndex = categoryTabs.length - 1;
    }

    if (targetIndex !== null) {
      e.preventDefault();
      const targetTab = categoryTabs[targetIndex];
      onCategoryChange(targetTab.id);
      tabRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <section
      id="menu"
      className="py-14 sm:py-20 bg-[#FAF1E4] border-y border-[#241B19]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Discreet Owner Price Preview Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#C81414]">
              {t.menu.kicker}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#241B19] text-balance">
              {t.menu.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C4E4A] max-w-2xl">
              {t.menu.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleReferencePrices}
            aria-pressed={showReferencePrices}
            className="self-start lg:self-auto min-h-10 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white border border-[#241B19]/15 text-[#5C4E4A] hover:text-[#241B19] hover:border-[#241B19]/30 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showReferencePrices ? (
              <EyeOff className="w-3.5 h-3.5 text-[#C81414]" aria-hidden="true" />
            ) : (
              <Eye className="w-3.5 h-3.5 text-[#5C4E4A]" aria-hidden="true" />
            )}
            <span>
              {showReferencePrices
                ? t.menu.ownerPreviewActive
                : t.menu.ownerPreviewInactive}
            </span>
          </button>
        </div>

        {/* Discreet Reference Price Note when Owner Preview Mode is active */}
        {showReferencePrices && (
          <div
            role="note"
            className="mb-6 px-4 py-3 rounded-xl bg-white border border-[#EAB308]/60 text-xs sm:text-sm text-[#241B19]"
          >
            {t.menu.referencePriceNote}
          </div>
        )}

        {/* Search Input + Results Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="relative flex-1 max-w-xl">
            <label htmlFor="menu-search" className="sr-only">
              {t.menu.searchLabel}
            </label>
            <Search
              className="w-4 h-4 text-[#5C4E4A] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && searchQuery) {
                  onSearchChange('');
                }
              }}
              placeholder={t.menu.searchPlaceholder}
              className="w-full min-h-12 ps-10 pe-10 py-2.5 rounded-xl bg-white border border-[#241B19]/15 text-sm sm:text-base text-[#241B19] placeholder:text-[#5C4E4A]/70 focus:border-[#C81414] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t.menu.clearSearch}
                className="absolute top-1/2 -translate-y-1/2 end-2 min-w-8 min-h-8 rounded-lg flex items-center justify-center text-[#5C4E4A] hover:text-[#C81414] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-sm font-semibold text-[#5C4E4A] tabular-nums whitespace-nowrap">
            {filteredItems.length} {t.menu.resultsCount}
          </p>
        </div>

        {/* Category Filter Tabs (Keyboard Accessible) */}
        <div
          role="tablist"
          aria-label={t.featured.categoriesTitle}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8"
        >
          {categoryTabs.map((tab, idx) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onCategoryChange(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-10 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#C81414] text-white border-[#C81414]'
                    : 'bg-white text-[#241B19] border-[#241B19]/15 hover:border-[#C81414]/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Menu Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#241B19]/10 p-10 text-center max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-[#241B19]">
              {t.menu.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#5C4E4A]">
              {t.menu.emptyDescription}
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
              }}
              className="mt-5 min-h-10 px-5 py-2 rounded-lg bg-[#C81414] text-white text-sm font-semibold hover:bg-[#9E0F0F] transition-colors cursor-pointer"
            >
              {t.menu.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                aria-label={`${item.name[locale]} — ${t.menu.dishDetailsAria}`}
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
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#5C4E4A]">
                      {getCategoryName(item.categoryId)}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#241B19] group-hover:text-[#C81414] transition-colors">
                      {item.name[locale]}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5C4E4A]/85">
                      {locale === 'ar' ? item.name.en : item.name.ar}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#241B19]/8 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#5C4E4A]">
                      {item.available
                        ? t.menu.availableLabel
                        : t.menu.unavailableLabel}
                    </span>
                    {showReferencePrices && (
                      <span className="text-sm font-bold text-[#C81414] tabular-nums">
                        {item.referencePriceSar} {t.menu.sarCurrency}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
