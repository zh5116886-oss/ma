import {Share2, Check, Lock, MessageCircle, Phone} from 'lucide-react';
import type {Language, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {buildTelHref, buildWhatsAppHref} from '../utils/contactLinks';

interface FooterProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
  onShareSite: () => void;
  copiedShare: boolean;
  onOpenAdmin: () => void;
}

export function Footer({
  config,
  lang,
  t,
  onShareSite,
  copiedShare,
  onOpenAdmin,
}: FooterProps) {
  return (
    <footer className="bg-[#0B0B0C] text-neutral-300 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-neutral-800">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-2xl font-semibold text-white">
              {config.businessName[lang]}
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-md">
              {config.tagline[lang]}
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="#home" className="hover:text-[#D4AF63] transition-colors">
                {t.nav.home}
              </a>
              <a href="#about" className="hover:text-[#D4AF63] transition-colors">
                {t.nav.about}
              </a>
              <a href="#services" className="hover:text-[#D4AF63] transition-colors">
                {t.nav.services}
              </a>
              <a href="#projects" className="hover:text-[#D4AF63] transition-colors">
                {t.nav.projects}
              </a>
              <a href="#locations" className="hover:text-[#D4AF63] transition-colors">
                {t.nav.locations}
              </a>
              <a href="#contact" className="hover:text-[#D4AF63] transition-colors">
                {t.nav.contact}
              </a>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-3 text-sm">
            <div className="flex items-center gap-3">
              <a
                href={buildTelHref(config.kuwaitPhone)}
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-[#D4AF63] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{config.kuwaitPhone}</span>
              </a>
              <a
                href={buildWhatsAppHref(config.kuwaitPhone)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.actions.whatsapp}
                className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#D4AF63] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.actions.whatsapp}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onShareSite}
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-neutral-800 hover:border-[#B89146] rounded-sm text-xs text-neutral-200 transition-colors cursor-pointer"
            >
              {copiedShare ? (
                <Check className="w-3.5 h-3.5 text-[#D4AF63]" />
              ) : (
                <Share2 className="w-3.5 h-3.5 text-[#D4AF63]" />
              )}
              <span>{copiedShare ? t.actions.linkCopied : t.footer.shareLabel}</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>{t.footer.rights}</p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-[#D4AF63] transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t.footer.ownerDashboard}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
