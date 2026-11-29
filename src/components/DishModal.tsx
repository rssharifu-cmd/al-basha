import React, { useEffect } from 'react';
import { X, Phone, ExternalLink } from 'lucide-react';
import { BranchConfig, Locale, MenuCategory, MenuItem } from '../types/restaurant';
import { Translations } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface DishModalProps {
  item: MenuItem | null;
  categories: MenuCategory[];
  branch: BranchConfig;
  locale: Locale;
  t: Translations;
  showReferencePrices: boolean;
  onClose: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({
  item,
  categories,
  branch,
  locale,
  t,
  showReferencePrices,
  onClose,
}) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const categoryName =
    categories.find((c) => c.id === item.categoryId)?.name[locale] ?? '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241B19]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FFF8EF] rounded-2xl border border-[#241B19]/15 max-w-lg w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full bg-[#F4EADC]">
          <ResilientImage
            src={item.imagePath}
            alt={item.name[locale]}
            sourceUrl={item.sourceUrl}
            locale={locale}
            loading="eager"
            className="w-full h-full"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.menu.closeModal}
            className="absolute top-3 end-3 min-w-10 min-h-10 rounded-full bg-white/95 text-[#241B19] border border-[#241B19]/15 hover:text-[#C81414] flex items-center justify-center shadow-sm cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-xs font-semibold text-[#C81414]">
            {categoryName}
          </p>
          <h3
            id="dish-modal-title"
            className="mt-1 text-2xl font-bold text-[#241B19]"
          >
            {item.name[locale]}
          </h3>
          <p className="mt-1 text-sm text-[#5C4E4A]">
            {locale === 'ar' ? item.name.en : item.name.ar}
          </p>

          <dl className="mt-5 pt-4 border-t border-[#241B19]/10 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#5C4E4A]">{t.menu.availabilityLabel}</dt>
              <dd className="font-semibold text-[#241B19]">
                {item.available
                  ? t.menu.availableLabel
                  : t.menu.unavailableLabel}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#5C4E4A]">
                {showReferencePrices
                  ? t.menu.ownerPreviewLabel
                  : t.location.phoneLabel}
              </dt>
              <dd className="font-bold text-[#241B19] tabular-nums">
                {showReferencePrices
                  ? `${item.referencePriceSar} ${t.menu.sarCurrency}`
                  : t.menu.priceOnConfirmation}
              </dd>
            </div>
          </dl>

          {showReferencePrices && (
            <p className="mt-3 text-xs text-[#5C4E4A] bg-white p-3 rounded-lg border border-[#EAB308]/50">
              {t.menu.referencePriceNote}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <a
              href={branch.telephoneHref}
              className="min-h-11 px-5 py-2.5 rounded-xl bg-[#C81414] text-white text-sm font-semibold hover:bg-[#9E0F0F] transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t.hero.callBranch}</span>
            </a>

            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 px-4 py-2.5 rounded-xl bg-white border border-[#241B19]/15 text-xs font-semibold text-[#5C4E4A] hover:text-[#241B19] inline-flex items-center gap-1.5"
            >
              <span>{t.menu.sourceReference}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
