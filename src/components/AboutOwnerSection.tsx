import {useState} from 'react';
import {Upload, Phone, MessageCircle} from 'lucide-react';
import type {Language, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {buildTelHref, buildWhatsAppHref} from '../utils/contactLinks';

interface AboutOwnerSectionProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
  onOpenOwnerUpload: () => void;
}

export function AboutOwnerSection({
  config,
  lang,
  t,
  onOpenOwnerUpload,
}: AboutOwnerSectionProps) {
  const [photoError, setPhotoError] = useState(false);
  const hasPhoto = Boolean(config.ownerPhotoUrl && !photoError);

  return (
    <section id="about" className="marble-surface py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Circular Owner Portrait Column */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="relative p-2 rounded-full border border-[#B89146]/50 bg-white shadow-sm">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-2 border-[#0B0B0C] bg-[#141416] flex items-center justify-center">
                {hasPhoto ? (
                  <img
                    src={config.ownerPhotoUrl}
                    alt={`${config.businessName[lang]} — ${config.ownerName[lang]}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-[#171719] to-[#0B0B0C]">
                    <span className="font-display text-4xl font-semibold tracking-wider text-[#D4AF63]">
                      KMT
                    </span>
                    <span className="mt-2 text-xs text-neutral-300 font-medium">
                      {t.about.photoMissingTitle}
                    </span>
                    <span className="mt-1.5 text-[11px] text-neutral-400 leading-relaxed max-w-[180px]">
                      {t.about.photoMissingHint}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenOwnerUpload}
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-[#0B0B0C] underline underline-offset-4 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#B89146]" />
              <span>{t.actions.uploadPhoto}</span>
            </button>
          </div>

          {/* Editorial Introduction Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#B89146]">
                {t.about.kicker}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0B0C] tracking-tight"
                style={{textWrap: 'balance'}}
              >
                {config.businessName[lang]}
              </h2>
              <p className="text-sm font-medium text-neutral-600">
                {config.ownerName[lang]} · {config.ownerRole[lang]}
              </p>
            </div>

            <div className="h-px w-16 bg-[#B89146]" aria-hidden="true" />

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl">
              {config.ownerIntro[lang]}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-neutral-600">
              <span>{t.about.kuwaitBaseLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{t.about.directSupervisionLabel}</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppHref(config.kuwaitPhone)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B0B0C] text-white hover:bg-[#B89146] hover:text-black text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.actions.whatsapp}</span>
              </a>
              <a
                href={buildTelHref(config.kuwaitPhone)}
                className="inline-flex items-center gap-2 px-5 py-3 border border-neutral-300 bg-white hover:border-[#0B0B0C] text-[#0B0B0C] text-sm font-medium rounded-sm transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#B89146] shrink-0" />
                <span dir="ltr">{config.kuwaitPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
