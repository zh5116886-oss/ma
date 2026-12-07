import {MapPin, Navigation, Home as HomeIcon, ExternalLink} from 'lucide-react';
import type {Language, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsViewUrl,
} from '../utils/contactLinks';

interface LocationsSectionProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
}

export function LocationsSection({config, lang, t}: LocationsSectionProps) {
  const viewMapUrl = buildGoogleMapsViewUrl(config.kuwaitMapsUrl);
  const directionsUrl = buildGoogleMapsDirectionsUrl(config.kuwaitMapsUrl);

  return (
    <section id="locations" className="marble-surface py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#B89146]">
            {t.locations.kicker}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0B0C] tracking-tight"
            style={{textWrap: 'balance'}}
          >
            {t.locations.title}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.locations.subtitle}
          </p>
        </div>

        {/* Two Completely Separate Location Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Section 1: Kuwait Business Location */}
          <div className="bg-[#0B0B0C] text-white border border-neutral-800 rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#D4AF63]">
                  {t.locations.kuwaitCardLabel}
                </span>
                <MapPin className="w-5 h-5 text-[#D4AF63] shrink-0" />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {t.locations.kuwaitCardTitle}
              </h3>

              <p className="text-sm text-neutral-300 leading-relaxed">
                {config.kuwaitLocationNote[lang]}
              </p>

              <dl className="pt-4 border-t border-neutral-800 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-400">{t.locations.kuwaitCountryField}</dt>
                  <dd className="font-medium text-white">{config.kuwaitCountryLabel[lang]}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-400">{t.contact.phoneLabel}</dt>
                  <dd className="font-medium text-[#D4AF63] tabular-nums" dir="ltr">
                    {config.kuwaitPhone}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-400">{t.locations.kuwaitMapsField}</dt>
                  <dd className="text-neutral-300 truncate max-w-[230px]" dir="ltr">
                    {config.kuwaitMapsUrl}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={viewMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#B89146] hover:bg-[#D4AF63] text-black text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>{t.actions.viewLocation}</span>
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-neutral-700 hover:border-[#D4AF63] text-white hover:text-[#D4AF63] text-sm font-medium rounded-sm transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>{t.actions.getDirections}</span>
              </a>
            </div>
          </div>

          {/* Section 2: Pakistan Home Address (Strictly Separate Residence) */}
          <div className="bg-white text-[#0B0B0C] border border-neutral-200 rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#B89146]">
                  {t.locations.pakistanCardLabel}
                </span>
                <HomeIcon className="w-5 h-5 text-[#B89146] shrink-0" />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B0B0C]">
                {t.locations.pakistanCardTitle}
              </h3>

              <p className="text-sm text-neutral-600 leading-relaxed">
                {config.pakistanLocationNote[lang]}
              </p>

              <dl className="pt-4 border-t border-neutral-200 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-500">{t.locations.countryField}</dt>
                  <dd className="font-semibold text-[#0B0B0C]">
                    {config.pakistanAddress.country[lang]}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-500">{t.locations.regionField}</dt>
                  <dd className="font-medium text-[#0B0B0C]">
                    {config.pakistanAddress.region[lang]}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-500">{t.locations.areaField}</dt>
                  <dd className="font-medium text-[#0B0B0C]">
                    {config.pakistanAddress.area[lang]}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-500">{t.locations.addressField}</dt>
                  <dd className="font-semibold text-[#0B0B0C] tabular-nums" dir="ltr">
                    {config.pakistanAddress.addressLine}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-neutral-100 text-xs text-neutral-500 leading-relaxed">
              {t.locations.separateNotice}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
