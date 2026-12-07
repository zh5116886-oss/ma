import {useState} from 'react';
import {MessageCircle, Phone, MapPin, ArrowDownRight} from 'lucide-react';
import {motion} from 'motion/react';
import type {Language, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {
  buildGoogleMapsDirectionsUrl,
  buildTelHref,
  buildWhatsAppHref,
} from '../utils/contactLinks';

interface HeroSectionProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
}

export function HeroSection({config, lang, t}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = buildWhatsAppHref(
    config.kuwaitPhone,
    lang === 'ar'
      ? `مرحباً ${config.businessName.ar}، أود الاستفسار عن أعمال الرخام والبلاط في الكويت.`
      : lang === 'ur'
        ? `السلام علیکم ${config.businessName.ur}، میں کویت میں ماربل اور ٹائل کے کام کے بارے میں معلومات لینا چاہتا ہوں۔`
        : `Hello ${config.businessName.en}, I would like to inquire about marble and bathroom installation in Kuwait.`
  );

  return (
    <section
      id="home"
      className="relative bg-[#0B0B0C] text-white overflow-hidden"
    >
      {/* Full-bleed luxury marble bathroom backdrop with contrast scrim */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#D4AF63]">
                <span>{t.hero.regionLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-neutral-300">{t.hero.serviceScope}</span>
              </div>

              <h1
                className="font-display text-white font-semibold tracking-tight leading-[1.08]"
                style={{fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance'}}
              >
                {config.heroHeadline[lang]}
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                {config.heroSubheadline[lang]}
              </p>
            </div>

            {/* Primary & Secondary Action Strip */}
            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#B89146] hover:bg-[#D4AF63] text-black font-semibold text-sm rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{t.actions.whatsapp}</span>
                </a>

                <a
                  href={buildTelHref(config.kuwaitPhone)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-neutral-700 hover:border-[#D4AF63] text-white hover:text-[#D4AF63] font-medium text-sm rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{t.actions.callNow}</span>
                </a>

                <a
                  href={buildGoogleMapsDirectionsUrl(config.kuwaitMapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-neutral-800 bg-[#151517] hover:border-neutral-600 text-neutral-200 font-medium text-sm rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-4 h-4 text-[#D4AF63] shrink-0" />
                  <span>{t.actions.getDirections}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-neutral-800/90 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
                <span className="tabular-nums" dir="ltr">
                  {config.kuwaitPhone}
                </span>
                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-[#D4AF63] transition-colors whitespace-nowrap"
                >
                  <span>{t.actions.exploreServices}</span>
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Dominant Visual Container */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[470px] rounded-sm overflow-hidden border border-neutral-800 bg-[#151517]"
          >
            {!imgError && config.heroImageUrl ? (
              <img
                src={config.heroImageUrl}
                alt={config.businessName[lang]}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#171719] to-[#0B0B0C]">
                <span className="font-display text-3xl text-[#D4AF63]">
                  {config.businessName[lang]}
                </span>
                <span className="mt-2 text-xs text-neutral-400">
                  {config.tagline[lang]}
                </span>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#D4AF63] font-medium">
                  {config.businessName[lang]}
                </p>
                <p className="text-sm text-neutral-200 mt-0.5 max-w-sm">
                  {config.tagline[lang]}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
