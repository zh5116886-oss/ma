import {useState} from 'react';
import {Menu, X, Phone, Share2, Check} from 'lucide-react';
import type {Language, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {buildTelHref} from '../utils/contactLinks';

interface NavbarProps {
  config: SiteConfig;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: UiTranslations;
  onOpenAdmin: () => void;
  onShareSite: () => void;
  copiedShare: boolean;
}

export function Navbar({
  config,
  lang,
  onChangeLang,
  t,
  onOpenAdmin,
  onShareSite,
  copiedShare,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    {href: '#home', label: t.nav.home},
    {href: '#about', label: t.nav.about},
    {href: '#services', label: t.nav.services},
    {href: '#projects', label: t.nav.projects},
    {href: '#locations', label: t.nav.locations},
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Slim non-sticky utility strip for phone, language switch & share */}
      <div className="bg-[#0B0B0C] text-neutral-300 border-b border-neutral-800/80 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={buildTelHref(config.kuwaitPhone)}
              dir="ltr"
              className="inline-flex items-center gap-1.5 text-[#D4AF63] hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{config.kuwaitPhone}</span>
            </a>
            <span className="hidden sm:inline text-neutral-600" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-neutral-400 truncate">
              {config.kuwaitCountryLabel[lang]}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center gap-1 text-[11px] font-medium"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#B89146] text-black font-semibold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ar')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-[#B89146] text-black font-semibold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ur')}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'ur'
                    ? 'bg-[#B89146] text-black font-semibold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                اردو
              </button>
            </div>

            <span className="text-neutral-700 hidden sm:inline" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={onShareSite}
              className="hidden sm:inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#D4AF63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedShare ? (
                <Check className="w-3.5 h-3.5 text-[#D4AF63]" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
              <span>{copiedShare ? t.actions.linkCopied : t.actions.shareWebsite}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky 3-zone header: Brand — Nav Links — Primary CTA */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0C] whitespace-nowrap shrink-0"
          >
            {config.businessName[lang]}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-700">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-[#0B0B0C] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#B89146] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA (+ Mobile menu toggle on small viewports) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#0B0B0C] text-white hover:bg-[#B89146] hover:text-black transition-colors rounded-sm whitespace-nowrap shrink-0"
            >
              {t.actions.contactUs}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-neutral-200 text-[#0B0B0C] hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-5 space-y-4">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="py-3 px-2 text-base font-medium text-neutral-900 border-b border-neutral-100 hover:text-[#B89146] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="py-3 px-2 text-base font-medium text-neutral-900 border-b border-neutral-100 hover:text-[#B89146] transition-colors"
              >
                {t.nav.contact}
              </a>
            </nav>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onShareSite();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-neutral-300 text-neutral-900 rounded-sm hover:bg-neutral-50 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedShare ? t.actions.linkCopied : t.actions.shareWebsite}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 cursor-pointer"
              >
                <span>{t.nav.admin}</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
