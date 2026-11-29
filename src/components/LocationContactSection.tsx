import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  ExternalLink,
  ClipboardCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { BranchConfig, Locale } from '../types/restaurant';
import { Translations } from '../data/i18n';

interface LocationContactSectionProps {
  locale: Locale;
  t: Translations;
  branch: BranchConfig;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({
  locale,
  t,
  branch,
}) => {
  const [checklistOpen, setChecklistOpen] = useState(false);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    'Al Basha Restaurant Muruj Al Amir Tabuk'
  )}&hl=${locale}&z=15&output=embed`;

  return (
    <section
      id="location"
      className="py-14 sm:py-20 bg-[#FAF1E4] border-t border-[#241B19]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-wide text-[#C81414]">
            {t.location.kicker}
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#241B19] text-balance">
            {t.location.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5C4E4A] max-w-2xl">
            {t.location.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Contact & Hours Card */}
          <div
            id="contact"
            className="lg:col-span-5 bg-white rounded-2xl border border-[#241B19]/10 p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#C81414] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-bold text-[#5C4E4A]">
                    {t.location.addressLabel}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-[#241B19]">
                    {branch.address[locale]}
                  </p>
                </div>
              </div>

              {/* Telephone */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#241B19]/10">
                <Phone
                  className="w-5 h-5 text-[#C81414] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-bold text-[#5C4E4A]">
                    {t.location.phoneLabel}
                  </h3>
                  <a
                    href={branch.telephoneHref}
                    dir="ltr"
                    className="mt-1 inline-block text-lg font-bold text-[#241B19] hover:text-[#C81414] transition-colors tabular-nums"
                  >
                    {branch.telephoneDisplay}
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#241B19]/10">
                <Clock
                  className="w-5 h-5 text-[#C81414] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <h3 className="text-xs font-bold text-[#5C4E4A]">
                    {t.location.hoursLabel}
                  </h3>
                  <dl className="mt-2 space-y-2.5 text-sm">
                    {branch.openingHours.map((slot) => (
                      <div
                        key={slot.id}
                        className="flex flex-wrap items-baseline justify-between gap-2"
                      >
                        <dt className="font-semibold text-[#241B19]">
                          {slot.days[locale]}
                        </dt>
                        <dd className="text-[#5C4E4A] tabular-nums">
                          <span>{slot.hours[locale]}</span>
                          {slot.pendingConfirmation && (
                            <span className="block text-xs text-[#9E0F0F] font-medium mt-0.5">
                              {t.location.pendingBadge}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Services */}
              <div className="pt-4 border-t border-[#241B19]/10">
                <h3 className="text-xs font-bold text-[#5C4E4A]">
                  {t.location.servicesLabel}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#241B19]">
                  {branch.services.map((s) => s[locale]).join(' · ')}
                </p>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-4 border-t border-[#241B19]/10 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={branch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 px-5 py-3 rounded-xl bg-[#C81414] text-white text-sm font-semibold hover:bg-[#9E0F0F] transition-colors inline-flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>{t.location.openGoogleMaps}</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={branch.telephoneHref}
                  className="min-h-11 px-4 py-2.5 rounded-xl bg-[#FFF8EF] border border-[#241B19]/15 text-sm font-semibold text-[#241B19] hover:border-[#C81414] hover:text-[#C81414] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#C81414]" aria-hidden="true" />
                  <span>{t.location.callNow}</span>
                </a>

                <a
                  href={branch.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-4 py-2.5 rounded-xl bg-[#FFF8EF] border border-[#241B19]/15 text-sm font-semibold text-[#241B19] hover:border-[#C81414] hover:text-[#C81414] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4 text-[#C81414]" aria-hidden="true" />
                  <span>{t.location.openWaze}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Map Embed & Direct Location Fallback */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#241B19]/10 overflow-hidden flex flex-col min-h-[340px] lg:min-h-[460px]">
            <div className="px-5 py-3.5 border-b border-[#241B19]/10 flex flex-wrap items-center justify-between gap-2 bg-white">
              <div>
                <h3 className="text-sm font-bold text-[#241B19]">
                  {t.location.mapTitle}
                </h3>
                <p className="text-xs text-[#5C4E4A]">
                  {t.location.mapDescription}
                </p>
              </div>
              <a
                href={branch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#C81414] hover:underline inline-flex items-center gap-1"
              >
                <span>{t.hero.getDirections}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="relative flex-1 bg-[#F4EADC] min-h-[300px]">
              <iframe
                title={t.location.mapTitle}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px] border-0"
              />
            </div>
          </div>
        </div>

        {/* Discreet Owner Pre-Launch Confirmation Checklist */}
        <div className="mt-8 bg-white rounded-2xl border border-[#241B19]/10 overflow-hidden">
          <button
            type="button"
            onClick={() => setChecklistOpen((prev) => !prev)}
            aria-expanded={checklistOpen}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-start hover:bg-[#FFF8EF]/60 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#241B19]">
              <ClipboardCheck
                className="w-4 h-4 text-[#C81414]"
                aria-hidden="true"
              />
              <span>{t.ownerChecklist.toggleButton}</span>
            </span>
            {checklistOpen ? (
              <ChevronUp className="w-4 h-4 text-[#5C4E4A]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#5C4E4A]" aria-hidden="true" />
            )}
          </button>

          {checklistOpen && (
            <div className="px-5 pb-5 pt-2 border-t border-[#241B19]/10">
              <h3 className="text-base font-bold text-[#241B19]">
                {t.ownerChecklist.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#5C4E4A]">
                {t.ownerChecklist.subtitle}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#241B19] list-disc list-inside">
                {t.ownerChecklist.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
