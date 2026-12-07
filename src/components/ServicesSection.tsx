import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import type {Language, ServiceItem, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {buildWhatsAppHref} from '../utils/contactLinks';

interface ServicesSectionProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
}

function ServiceCard({
  service,
  lang,
  phone,
  businessName,
  ctaLabel,
}: {
  service: ServiceItem;
  lang: Language;
  phone: string;
  businessName: string;
  ctaLabel: string;
}) {
  const [imgError, setImgError] = useState(false);

  const inquiryMsg =
    lang === 'ar'
      ? `مرحباً ${businessName}، أود الاستفسار عن خدمة: ${service.title.ar}`
      : lang === 'ur'
        ? `السلام علیکم ${businessName}، مجھے اس سروس کے بارے میں معلومات چاہیے: ${service.title.ur}`
        : `Hello ${businessName}, I would like to inquire about: ${service.title.en}`;

  return (
    <article className="group bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col transition-colors hover:border-[#B89146]">
      <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden">
        {!imgError && service.imageUrl ? (
          <img
            src={service.imageUrl}
            alt={service.title[lang]}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-neutral-900 to-neutral-800 text-center">
            <span className="font-display text-xl text-[#D4AF63]">
              {service.title[lang]}
            </span>
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#B89146] tabular-nums">
            {service.number}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B0B0C] leading-snug">
            {service.title[lang]}
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {service.description[lang]}
          </p>
        </div>

        <div className="pt-3 border-t border-neutral-100">
          <a
            href={buildWhatsAppHref(phone, inquiryMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B0B0C] hover:text-[#B89146] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#B89146] shrink-0" />
            <span>{ctaLabel}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({config, lang, t}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-white py-16 sm:py-24 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#B89146]">
            {t.services.kicker}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0B0C] tracking-tight"
            style={{textWrap: 'balance'}}
          >
            {t.services.title}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {config.services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              lang={lang}
              phone={config.kuwaitPhone}
              businessName={config.businessName[lang]}
              ctaLabel={t.services.inquireService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
