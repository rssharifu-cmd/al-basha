/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ACTIVE_BRANCH_ID, getActiveBranch } from './data/branches';
import { BRANCH_GALLERY_PHOTOS } from './data/gallery';
import { TRANSLATIONS } from './data/i18n';
import { MENU_CATEGORIES, MENU_ITEMS } from './data/menu';
import { Locale, MenuCategoryId, MenuItem } from './types/restaurant';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedSection } from './components/FeaturedSection';
import { MenuSection } from './components/MenuSection';
import { DishModal } from './components/DishModal';
import { GallerySection } from './components/GallerySection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

const LOCALE_STORAGE_KEY = 'albasha_locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'ar';
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'ar';
}

function getInitialDemoPricing(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('demo') === '1' || params.get('prices') === '1';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showReferencePrices, setShowReferencePrices] = useState<boolean>(
    getInitialDemoPricing
  );
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const branch = getActiveBranch(ACTIVE_BRANCH_ID);
  const t = TRANSLATIONS[locale];

  // Sync document lang, dir, title, and meta description dynamically
  useEffect(() => {
    const dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = t.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', t.meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', t.meta.description);
    }

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale, t.meta.description, t.meta.title]);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleSelectCategoryFromFeatured = (categoryId: MenuCategoryId) => {
    setActiveCategory(categoryId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EF] text-[#241B19]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#C81414] focus:text-white focus:font-semibold"
      >
        {t.nav.skipToContent}
      </a>

      <Header
        locale={locale}
        t={t}
        brandName={branch.name[locale]}
        onToggleLocale={handleToggleLocale}
      />

      <main id="main-content" className="flex-1">
        <HeroSection locale={locale} t={t} branch={branch} />

        <FeaturedSection
          locale={locale}
          t={t}
          categories={MENU_CATEGORIES}
          items={MENU_ITEMS}
          showReferencePrices={showReferencePrices}
          onSelectCategory={handleSelectCategoryFromFeatured}
          onSelectItem={setSelectedDish}
        />

        <MenuSection
          locale={locale}
          t={t}
          categories={MENU_CATEGORIES}
          items={MENU_ITEMS}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          showReferencePrices={showReferencePrices}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onToggleReferencePrices={() =>
            setShowReferencePrices((prev) => !prev)
          }
          onSelectItem={setSelectedDish}
        />

        <GallerySection
          locale={locale}
          t={t}
          branch={branch}
          photos={BRANCH_GALLERY_PHOTOS}
        />

        <LocationContactSection locale={locale} t={t} branch={branch} />
      </main>

      <Footer locale={locale} t={t} branch={branch} />

      <MobileStickyBar t={t} branch={branch} />

      <DishModal
        item={selectedDish}
        categories={MENU_CATEGORIES}
        branch={branch}
        locale={locale}
        t={t}
        showReferencePrices={showReferencePrices}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
