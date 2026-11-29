import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { BranchConfig, GalleryPhoto, Locale } from '../types/restaurant';
import { Translations } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  locale: Locale;
  t: Translations;
  branch: BranchConfig;
  photos: GalleryPhoto[];
}

type GalleryFilter = 'all' | 'interior' | 'food';

export const GallerySection: React.FC<GallerySectionProps> = ({
  locale,
  t,
  branch,
  photos,
}) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return photos;
    if (filter === 'interior') return photos.filter((p) => p.kind === 'interior');
    return photos.filter((p) => p.kind === 'food' || p.kind === 'beverage');
  }, [photos, filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : locale === 'ar'
            ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length
            : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : locale === 'ar'
            ? (prev + 1) % filteredPhotos.length
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPhotos.length, locale]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#C81414]">
              {t.gallery.kicker}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#241B19] text-balance">
              {t.gallery.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C4E4A] max-w-2xl">
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: t.gallery.filterAll },
                { id: 'interior', label: t.gallery.filterInterior },
                { id: 'food', label: t.gallery.filterFood },
              ] as { id: GalleryFilter; label: string }[]
            ).map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    setFilter(btn.id);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`min-h-10 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer border transition-colors ${
                    active
                      ? 'bg-[#241B19] text-white border-[#241B19]'
                      : 'bg-white text-[#241B19] border-[#241B19]/15 hover:border-[#C81414]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group text-start bg-white rounded-2xl border border-[#241B19]/10 overflow-hidden hover:border-[#C81414]/60 transition-all duration-200 cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4EADC]">
                <ResilientImage
                  src={photo.imagePath}
                  alt={photo.alt[locale]}
                  sourceUrl={photo.sourceUrl}
                  locale={locale}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-3.5">
                <p className="text-sm font-semibold text-[#241B19] group-hover:text-[#C81414] transition-colors">
                  {photo.title[locale]}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:justify-start">
          <a
            href={branch.restaurantGuruUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 px-5 py-2.5 rounded-xl bg-white border border-[#241B19]/15 text-sm font-semibold text-[#241B19] hover:border-[#C81414] hover:text-[#C81414] transition-colors inline-flex items-center gap-2"
          >
            <span>{t.gallery.viewExternalGallery}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#241B19]/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[locale]}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FFF8EF] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#241B19]/10">
              <div>
                <h3 className="text-base font-bold text-[#241B19]">
                  {activePhoto.title[locale]}
                </h3>
                <p className="text-xs text-[#5C4E4A] tabular-nums">
                  {lightboxIndex + 1} {t.gallery.photoCounter}{' '}
                  {filteredPhotos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="min-w-10 min-h-10 rounded-full bg-white border border-[#241B19]/15 text-[#241B19] hover:text-[#C81414] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#241B19] flex items-center justify-center max-h-[70vh]">
              <ResilientImage
                src={activePhoto.imagePath}
                alt={activePhoto.alt[locale]}
                sourceUrl={activePhoto.sourceUrl}
                locale={locale}
                loading="eager"
                className="w-full max-h-[70vh]"
                imgClassName="w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between gap-3 bg-[#FFF8EF]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredPhotos.length) %
                        filteredPhotos.length
                    )
                  }
                  aria-label={t.gallery.previousPhoto}
                  className="min-h-10 px-3.5 py-2 rounded-lg bg-white border border-[#241B19]/15 text-[#241B19] hover:border-[#C81414] inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                >
                  {locale === 'ar' ? (
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{t.gallery.previousPhoto}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                  aria-label={t.gallery.nextPhoto}
                  className="min-h-10 px-3.5 py-2 rounded-lg bg-white border border-[#241B19]/15 text-[#241B19] hover:border-[#C81414] inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                >
                  <span>{t.gallery.nextPhoto}</span>
                  {locale === 'ar' ? (
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={activePhoto.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#C81414] hover:underline inline-flex items-center gap-1"
              >
                <span>{t.gallery.viewSource}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
