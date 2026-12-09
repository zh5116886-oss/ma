import {useEffect, useState} from 'react';
import {DEFAULT_SITE_CONFIG} from './data/defaultSiteData';
import {UI_TRANSLATIONS} from './data/translations';
import type {Language, SiteConfig} from './types/site';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutOwnerSection} from './components/AboutOwnerSection';
import {ServicesSection} from './components/ServicesSection';
import {ProjectsSection} from './components/ProjectsSection';
import {LocationsSection} from './components/LocationsSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {AdminDashboard, type AdminTab} from './components/AdminDashboard';

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('kmt_lang');
      if (saved === 'en' || saved === 'ar' || saved === 'ur') {
        return saved;
      }
    }
    return 'en';
  });
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTab>('business');
  const [copiedShare, setCopiedShare] = useState(false);

  // Sync RTL / LTR direction and language attribute on <html>
  useEffect(() => {
    const isRtl = lang === 'ar' || lang === 'ur';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    window.localStorage.setItem('kmt_lang', lang);
  }, [lang]);

  // Load persisted site config from Express server
  useEffect(() => {
    let active = true;
    fetch('/api/site')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SiteConfig | null) => {
        if (active && data) {
          setConfig(data);
        }
      })
      .catch(() => {
        // Keep default config if offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Support #admin hash route
  useEffect(() => {
    if (window.location.hash === '#admin') {
      setAdminOpen(true);
    }
  }, []);

  const t = UI_TRANSLATIONS[lang];

  const handleShareSite = async () => {
    const shareUrl = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({
          title: config.businessName[lang],
          text: config.tagline[lang],
          url: shareUrl,
        });
        return;
      } catch {
        // Fall through to clipboard copy if user dismissed native share
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const openAdminAt = (tab: AdminTab) => {
    setAdminInitialTab(tab);
    setAdminOpen(true);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  if (adminOpen) {
    return (
      <AdminDashboard
        config={config}
        lang={lang}
        t={t}
        initialTab={adminInitialTab}
        onClose={() => {
          setAdminOpen(false);
          if (window.location.hash === '#admin') {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }}
        onConfigUpdated={(updated) => setConfig(updated)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B0B0C]">
      <Navbar
        config={config}
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onOpenAdmin={() => openAdminAt('business')}
        onShareSite={() => void handleShareSite()}
        copiedShare={copiedShare}
      />

      <main className="flex-1">
        <HeroSection config={config} lang={lang} t={t} />
        <AboutOwnerSection
          config={config}
          lang={lang}
          t={t}
          onOpenOwnerUpload={() => openAdminAt('owner')}
        />
        <ServicesSection config={config} lang={lang} t={t} />
        <ProjectsSection config={config} lang={lang} t={t} />
        <LocationsSection config={config} lang={lang} t={t} />
        <ContactSection
          config={config}
          lang={lang}
          t={t}
          onShareSite={() => void handleShareSite()}
          copiedShare={copiedShare}
        />
      </main>

      <Footer
        config={config}
        lang={lang}
        t={t}
        onShareSite={() => void handleShareSite()}
        copiedShare={copiedShare}
        onOpenAdmin={() => openAdminAt('business')}
      />
    </div>
  );
}
