import {useEffect, useState, type ChangeEvent, type FormEvent} from 'react';
import {
  ArrowLeft,
  Save,
  Upload,
  Trash2,
  Plus,
  Lock,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Image as ImageIcon,
  Video,
} from 'lucide-react';
import type {
  InquiryItem,
  Language,
  LocalizedText,
  ProjectCategory,
  ProjectItem,
  ProjectMediaType,
  SiteConfig,
} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {buildWhatsAppHref} from '../utils/contactLinks';

export type AdminTab =
  | 'business'
  | 'owner'
  | 'services'
  | 'projects'
  | 'inquiries'
  | 'security';

interface AdminDashboardProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
  initialTab?: AdminTab;
  onClose: () => void;
  onConfigUpdated: (updated: SiteConfig) => void;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function LocalizedInputs({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
}) {
  const fields: Array<{code: Language; tag: string; dir: 'ltr' | 'rtl'}> = [
    {code: 'en', tag: 'English', dir: 'ltr'},
    {code: 'ar', tag: 'العربية', dir: 'rtl'},
    {code: 'ur', tag: 'اردو', dir: 'rtl'},
  ];

  return (
    <div className="space-y-2.5 p-4 bg-[#FAF9F6] border border-neutral-200 rounded-sm">
      <p className="text-xs font-semibold text-[#0B0B0C]">{label}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {fields.map((f) => (
          <div key={f.code}>
            <span className="block text-[11px] font-medium text-neutral-500 mb-1">
              {f.tag}
            </span>
            {multiline ? (
              <textarea
                rows={3}
                dir={f.dir}
                value={value[f.code]}
                onChange={(e) => onChange({...value, [f.code]: e.target.value})}
                className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-sm text-xs text-[#0B0B0C] focus:outline-none focus:border-[#B89146]"
              />
            ) : (
              <input
                type="text"
                dir={f.dir}
                value={value[f.code]}
                onChange={(e) => onChange({...value, [f.code]: e.target.value})}
                className="w-full px-3 py-2 bg-white border border-neutral-300 rounded-sm text-xs text-[#0B0B0C] focus:outline-none focus:border-[#B89146]"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminDashboard({
  config,
  lang,
  t,
  initialTab = 'business',
  onClose,
  onConfigUpdated,
}: AdminDashboardProps) {
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [pinRequired, setPinRequired] = useState<boolean>(Boolean(config.adminPinEnabled));
  const [pinVerified, setPinVerified] = useState<boolean>(!config.adminPinEnabled);
  const [adminPin, setAdminPin] = useState<string>('');
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{type: 'ok' | 'err'; text: string} | null>(null);

  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // New project form state
  const [newProjTitleEn, setNewProjTitleEn] = useState('');
  const [newProjTitleAr, setNewProjTitleAr] = useState('');
  const [newProjTitleUr, setNewProjTitleUr] = useState('');
  const [newProjCapEn, setNewProjCapEn] = useState('');
  const [newProjCapAr, setNewProjCapAr] = useState('');
  const [newProjCapUr, setNewProjCapUr] = useState('');
  const [newProjCat, setNewProjCat] = useState<ProjectCategory>('bathroom');
  const [newProjMediaType, setNewProjMediaType] = useState<ProjectMediaType>('image');
  const [newProjMediaUrl, setNewProjMediaUrl] = useState('');

  // Security PIN settings
  const [newPinValue, setNewPinValue] = useState('');
  const [securityMsg, setSecurityMsg] = useState('');

  useEffect(() => {
    setDraft(config);
    setPinRequired(Boolean(config.adminPinEnabled));
    if (!config.adminPinEnabled) {
      setPinVerified(true);
    }
  }, [config]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (activeTab === 'inquiries' && pinVerified) {
      fetchInquiries();
    }
  }, [activeTab, pinVerified]);

  const authHeaders = (): Record<string, string> => {
    const headers: Record<string, string> = {'Content-Type': 'application/json'};
    if (adminPin) {
      headers['x-admin-pin'] = adminPin;
    }
    return headers;
  };

  const fetchInquiries = async () => {
    setLoadingInquiries(true);
    try {
      const res = await fetch('/api/inquiries', {headers: authHeaders()});
      if (res.ok) {
        const data = (await res.json()) as InquiryItem[];
        setInquiries(data);
      }
    } finally {
      setLoadingInquiries(false);
    }
  };

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    setPinError('');
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({pin: pinInput}),
      });
      if (res.ok) {
        setAdminPin(pinInput);
        setPinVerified(true);
      } else {
        setPinError(t.admin.pinWrong);
      }
    } catch {
      setPinError(t.admin.pinWrong);
    }
  };

  const handleUploadFile = async (
    file: File,
    onSuccess: (url: string, detectedType: ProjectMediaType) => void
  ) => {
    setUploading(true);
    setStatusMessage(null);
    try {
      const dataBase64 = await fileToBase64(file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          filename: file.name,
          mimeType: file.type,
          dataBase64,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Upload failed');
      }
      const mediaType: ProjectMediaType = file.type.startsWith('video/') ? 'video' : 'image';
      onSuccess(json.url, mediaType);
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Upload failed',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSaveConfig = async (nextConfig: SiteConfig = draft) => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/site', {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify(nextConfig),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t.admin.saveError);
      }
      onConfigUpdated(data);
      setDraft(data);
      setStatusMessage({type: 'ok', text: t.admin.savedSuccess});
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : t.admin.saveError,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAddProject = (e: FormEvent) => {
    e.preventDefault();
    if (!newProjMediaUrl.trim()) {
      setStatusMessage({type: 'err', text: 'Please upload or enter a project photo or video URL.'});
      return;
    }

    const titleEn = newProjTitleEn.trim() || 'Kuwait Marble Installation';
    const item: ProjectItem = {
      id: `prj_${Date.now()}`,
      title: {
        en: titleEn,
        ar: newProjTitleAr.trim() || titleEn,
        ur: newProjTitleUr.trim() || titleEn,
      },
      caption: {
        en: newProjCapEn.trim() || 'Custom marble and tile installation in Kuwait.',
        ar: newProjCapAr.trim() || newProjCapEn.trim() || 'تنفيذ أعمال الرخام والبلاط في الكويت.',
        ur: newProjCapUr.trim() || newProjCapEn.trim() || 'کویت میں ماربل اور ٹائل کی تنصیب۔',
      },
      category: newProjCat,
      mediaType: newProjMediaType,
      mediaUrl: newProjMediaUrl.trim(),
      locationLabel: {en: 'Kuwait', ar: 'الكويت', ur: 'کویت'},
    };

    const next = {...draft, projects: [item, ...draft.projects]};
    setDraft(next);
    void handleSaveConfig(next);

    setNewProjTitleEn('');
    setNewProjTitleAr('');
    setNewProjTitleUr('');
    setNewProjCapEn('');
    setNewProjCapAr('');
    setNewProjCapUr('');
    setNewProjMediaUrl('');
  };

  const handleDeleteProject = (id: string) => {
    const next = {
      ...draft,
      projects: draft.projects.filter((p) => p.id !== id),
    };
    setDraft(next);
    void handleSaveConfig(next);
  };

  const handleDeleteInquiry = async (id: string) => {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handlePinToggle = async (enable: boolean) => {
    setSecurityMsg('');
    try {
      const res = await fetch('/api/admin/pin', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({enable, newPin: newPinValue}),
      });
      const json = await res.json();
      if (!res.ok) {
        setSecurityMsg(json.error || 'Failed to update PIN');
        return;
      }
      if (enable) {
        setAdminPin(newPinValue);
        setPinRequired(true);
        setSecurityMsg('Admin PIN enabled.');
      } else {
        setAdminPin('');
        setPinRequired(false);
        setSecurityMsg('Admin PIN disabled.');
      }
      setNewPinValue('');
      onConfigUpdated({...draft, adminPinEnabled: enable});
    } catch {
      setSecurityMsg('Unable to update PIN settings.');
    }
  };

  if (pinRequired && !pinVerified) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#151517] border border-neutral-800 rounded-sm p-8 space-y-6">
          <div className="flex items-center justify-between">
            <Lock className="w-6 h-6 text-[#D4AF63]" />
            <button
              type="button"
              onClick={onClose}
              className="text-xs text-neutral-400 hover:text-white cursor-pointer"
            >
              {t.admin.backToSite}
            </button>
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-semibold text-white">
              {t.admin.pinPromptTitle}
            </h1>
            <p className="text-sm text-neutral-400">{t.admin.pinPromptDesc}</p>
          </div>
          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={t.admin.pinPlaceholder}
              className="w-full px-4 py-3 bg-[#0B0B0C] border border-neutral-700 rounded-sm text-sm text-white focus:outline-none focus:border-[#D4AF63]"
            />
            {pinError && <p className="text-xs text-red-400">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-[#B89146] hover:bg-[#D4AF63] text-black text-sm font-semibold rounded-sm transition-colors cursor-pointer"
            >
              {t.admin.pinSubmit}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: Array<{key: AdminTab; label: string}> = [
    {key: 'business', label: t.admin.tabBusiness},
    {key: 'owner', label: t.admin.tabOwner},
    {key: 'services', label: t.admin.tabServices},
    {key: 'projects', label: t.admin.tabProjects},
    {key: 'inquiries', label: t.admin.tabInquiries},
    {key: 'security', label: t.admin.tabSecurity},
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B0B0C]">
      {/* Sticky Admin Bar */}
      <header className="sticky top-0 z-30 bg-[#0B0B0C] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-300 hover:text-[#D4AF63] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t.admin.backToSite}</span>
            </button>
            <span className="text-neutral-700 hidden sm:inline" aria-hidden="true">|</span>
            <h1 className="font-display text-lg sm:text-xl font-semibold text-white truncate">
              {t.admin.title}
            </h1>
          </div>

          <button
            type="button"
            disabled={saving || uploading}
            onClick={() => void handleSaveConfig(draft)}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#B89146] hover:bg-[#D4AF63] text-black text-xs sm:text-sm font-semibold rounded-sm transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Save className="w-4 h-4 shrink-0" />
            <span>{saving ? t.admin.saving : t.admin.saveChanges}</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <p className="text-sm text-neutral-600">{t.admin.subtitle}</p>

        {statusMessage && (
          <div
            role="status"
            className={`px-4 py-3 rounded-sm border text-sm flex items-center gap-2 ${
              statusMessage.type === 'ok'
                ? 'bg-white border-[#B89146] text-[#0B0B0C]'
                : 'bg-red-50 border-red-300 text-red-800'
            }`}
          >
            {statusMessage.type === 'ok' && (
              <CheckCircle2 className="w-4 h-4 text-[#B89146] shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Admin Section Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-neutral-200 rounded-sm">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-[#0B0B0C] text-white'
                  : 'text-neutral-600 hover:text-[#0B0B0C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: BUSINESS, PHONE & LOCATIONS */}
        {activeTab === 'business' && (
          <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#0B0B0C]">
              Business Info, Kuwait Location &amp; Pakistan Residence
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-2">
                  Kuwait Phone Number (+965)
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={draft.kuwaitPhone}
                  onChange={(e) => setDraft({...draft, kuwaitPhone: e.target.value})}
                  className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-sm text-sm tabular-nums"
                />
                <p className="mt-1 text-[11px] text-neutral-500">
                  Used automatically for Call Now and WhatsApp chat links.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-2">
                  Kuwait Google Maps Location Link
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    dir="ltr"
                    value={draft.kuwaitMapsUrl}
                    onChange={(e) => setDraft({...draft, kuwaitMapsUrl: e.target.value})}
                    className="flex-1 px-4 py-2.5 bg-white border border-neutral-300 rounded-sm text-sm"
                  />
                  <a
                    href={draft.kuwaitMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3.5 border border-neutral-300 rounded-sm text-xs font-medium hover:border-[#B89146]"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <LocalizedInputs
              label="Business Name"
              value={draft.businessName}
              onChange={(businessName) => setDraft({...draft, businessName})}
            />

            <LocalizedInputs
              label="Tagline"
              value={draft.tagline}
              onChange={(tagline) => setDraft({...draft, tagline})}
            />

            <LocalizedInputs
              label="Hero Headline"
              value={draft.heroHeadline}
              onChange={(heroHeadline) => setDraft({...draft, heroHeadline})}
            />

            <LocalizedInputs
              label="Hero Description"
              value={draft.heroSubheadline}
              onChange={(heroSubheadline) => setDraft({...draft, heroSubheadline})}
              multiline
            />

            <LocalizedInputs
              label="Kuwait Location Description"
              value={draft.kuwaitLocationNote}
              onChange={(kuwaitLocationNote) => setDraft({...draft, kuwaitLocationNote})}
              multiline
            />

            <div className="pt-4 border-t border-neutral-200 space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#0B0B0C]">
                Pakistan Home Address (Owner Residence — Separate from Kuwait)
              </h3>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-2">
                  House / Chak Address Line
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={draft.pakistanAddress.addressLine}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      pakistanAddress: {
                        ...draft.pakistanAddress,
                        addressLine: e.target.value,
                      },
                    })
                  }
                  className="w-full max-w-sm px-4 py-2.5 bg-white border border-neutral-300 rounded-sm text-sm"
                />
              </div>

              <LocalizedInputs
                label="Pakistan Region"
                value={draft.pakistanAddress.region}
                onChange={(region) =>
                  setDraft({
                    ...draft,
                    pakistanAddress: {...draft.pakistanAddress, region},
                  })
                }
              />

              <LocalizedInputs
                label="Pakistan Area"
                value={draft.pakistanAddress.area}
                onChange={(area) =>
                  setDraft({
                    ...draft,
                    pakistanAddress: {...draft.pakistanAddress, area},
                  })
                }
              />
            </div>
          </div>
        )}

        {/* TAB 2: OWNER PROFILE & PHOTO */}
        {activeTab === 'owner' && (
          <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#0B0B0C]">
              Owner Profile Picture &amp; Introduction
            </h2>

            <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-[#FAF9F6] border border-neutral-200 rounded-sm">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#B89146] bg-[#0B0B0C] flex items-center justify-center shrink-0">
                {draft.ownerPhotoUrl ? (
                  <img
                    src={draft.ownerPhotoUrl}
                    alt="Owner preview"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="font-display text-2xl text-[#D4AF63]">KMT</span>
                )}
              </div>

              <div className="space-y-3 text-center sm:text-start">
                <p className="text-sm font-medium text-[#0B0B0C]">
                  Upload Real Owner Photograph (Circular Frame)
                </p>
                <p className="text-xs text-neutral-600 max-w-md">
                  Select the owner portrait photo from your phone or computer. It is saved directly to your server and cropped cleanly as a circular profile picture.
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B0B0C] hover:bg-[#B89146] text-white hover:text-black text-xs font-semibold rounded-sm transition-colors cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Choose Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        void handleUploadFile(file, (url) => {
                          const next = {...draft, ownerPhotoUrl: url};
                          setDraft(next);
                          void handleSaveConfig(next);
                        });
                      }}
                    />
                  </label>

                  {draft.ownerPhotoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = {...draft, ownerPhotoUrl: ''};
                        setDraft(next);
                        void handleSaveConfig(next);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-neutral-300 text-xs text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove Photo</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <LocalizedInputs
              label="Owner Title / Name"
              value={draft.ownerName}
              onChange={(ownerName) => setDraft({...draft, ownerName})}
            />

            <LocalizedInputs
              label="Owner Role Subtitle"
              value={draft.ownerRole}
              onChange={(ownerRole) => setDraft({...draft, ownerRole})}
            />

            <LocalizedInputs
              label="Owner Introduction"
              value={draft.ownerIntro}
              onChange={(ownerIntro) => setDraft({...draft, ownerIntro})}
              multiline
            />
          </div>
        )}

        {/* TAB 3: SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            {draft.services.map((srv, idx) => (
              <div
                key={srv.id}
                className="bg-white border border-neutral-200 rounded-sm p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-[#0B0B0C]">
                    Service {srv.number}: {srv.title[lang]}
                  </h3>

                  <label className="inline-flex items-center gap-2 px-3.5 py-2 border border-neutral-300 hover:border-[#B89146] rounded-sm text-xs font-medium cursor-pointer">
                    <ImageIcon className="w-3.5 h-3.5 text-[#B89146]" />
                    <span>Change Service Photo</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        void handleUploadFile(file, (url) => {
                          const updatedServices = [...draft.services];
                          updatedServices[idx] = {...srv, imageUrl: url};
                          const next = {...draft, services: updatedServices};
                          setDraft(next);
                          void handleSaveConfig(next);
                        });
                      }}
                    />
                  </label>
                </div>

                <LocalizedInputs
                  label="Service Title"
                  value={srv.title}
                  onChange={(title) => {
                    const updatedServices = [...draft.services];
                    updatedServices[idx] = {...srv, title};
                    setDraft({...draft, services: updatedServices});
                  }}
                />

                <LocalizedInputs
                  label="Service Description"
                  value={srv.description}
                  onChange={(description) => {
                    const updatedServices = [...draft.services];
                    updatedServices[idx] = {...srv, description};
                    setDraft({...draft, services: updatedServices});
                  }}
                  multiline
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: PROJECTS & VIDEOS */}
        {activeTab === 'projects' && (
          <div className="space-y-8">
            <form
              onSubmit={handleAddProject}
              className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-2xl font-semibold text-[#0B0B0C]">
                Add New Project Photo or Video
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-2">
                    Category
                  </label>
                  <select
                    value={newProjCat}
                    onChange={(e) => setNewProjCat(e.target.value as ProjectCategory)}
                    className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded-sm text-sm"
                  >
                    <option value="bathroom">Bathroom</option>
                    <option value="marble">Marble</option>
                    <option value="stone">Natural Stone</option>
                    <option value="flooring">Flooring</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-2">
                    Upload Photo or Video (JPG, PNG, WebP, MP4, WebM)
                  </label>
                  <div className="flex gap-2 items-center">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B0B0C] hover:bg-[#B89146] text-white hover:text-black text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap">
                      <Upload className="w-4 h-4" />
                      <span>{uploading ? 'Uploading...' : 'Upload Media'}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
                        className="hidden"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          void handleUploadFile(file, (url, mediaType) => {
                            setNewProjMediaUrl(url);
                            setNewProjMediaType(mediaType);
                          });
                        }}
                      />
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      placeholder="or paste uploaded URL..."
                      value={newProjMediaUrl}
                      onChange={(e) => setNewProjMediaUrl(e.target.value)}
                      className="flex-1 px-3 py-2.5 border border-neutral-300 rounded-sm text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Project Title (English)"
                  value={newProjTitleEn}
                  onChange={(e) => setNewProjTitleEn(e.target.value)}
                  className="px-3 py-2 border border-neutral-300 rounded-sm text-xs"
                />
                <input
                  type="text"
                  dir="rtl"
                  placeholder="عنوان المشروع (عربي)"
                  value={newProjTitleAr}
                  onChange={(e) => setNewProjTitleAr(e.target.value)}
                  className="px-3 py-2 border border-neutral-300 rounded-sm text-xs"
                />
                <input
                  type="text"
                  dir="rtl"
                  placeholder="پروجیکٹ کا عنوان (اردو)"
                  value={newProjTitleUr}
                  onChange={(e) => setNewProjTitleUr(e.target.value)}
                  className="px-3 py-2 border border-neutral-300 rounded-sm text-xs"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Short description (English)"
                  value={newProjCapEn}
                  onChange={(e) => setNewProjCapEn(e.target.value)}
                  className="px-3 py-2 border border-neutral-300 rounded-sm text-xs"
                />
                <input
                  type="text"
                  dir="rtl"
                  placeholder="وصف قصير (عربي)"
                  value={newProjCapAr}
                  onChange={(e) => setNewProjCapAr(e.target.value)}
                  className="px-3 py-2 border border-neutral-300 rounded-sm text-xs"
                />
                <input
                  type="text"
                  dir="rtl"
                  placeholder="مختصر تفصیل (اردو)"
                  value={newProjCapUr}
                  onChange={(e) => setNewProjCapUr(e.target.value)}
                  className="px-3 py-2 border border-neutral-300 rounded-sm text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={uploading || saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B89146] hover:bg-[#D4AF63] text-black text-xs font-semibold rounded-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Projects Gallery</span>
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {draft.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] bg-neutral-900 relative overflow-hidden">
                    {proj.mediaType === 'video' ? (
                      <video
                        src={proj.mediaUrl}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={proj.mediaUrl}
                        alt={proj.title[lang]}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <span className="absolute top-2 start-2 px-2 py-0.5 bg-black/75 text-white text-[11px] rounded-sm inline-flex items-center gap-1">
                      {proj.mediaType === 'video' ? (
                        <Video className="w-3 h-3 text-[#D4AF63]" />
                      ) : (
                        <ImageIcon className="w-3 h-3 text-[#D4AF63]" />
                      )}
                      <span>{proj.category}</span>
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B0B0C] truncate">
                        {proj.title[lang]}
                      </p>
                      <p className="text-xs text-neutral-500 truncate">
                        {proj.caption[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj.id)}
                      aria-label="Remove project"
                      className="p-2 text-red-600 hover:bg-red-50 rounded-sm shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CUSTOMER INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0B0B0C]">
              Customer Contact Inquiries
            </h2>
            {loadingInquiries ? (
              <p className="text-sm text-neutral-500">Loading inquiries...</p>
            ) : inquiries.length === 0 ? (
              <p className="text-sm text-neutral-500 py-8 text-center border border-dashed border-neutral-300 rounded-sm">
                No inquiries received yet.
              </p>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-4 border border-neutral-200 rounded-sm bg-[#FAF9F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#0B0B0C]">
                        {inq.name} · <span dir="ltr" className="tabular-nums">{inq.phone}</span>
                      </p>
                      {inq.service && (
                        <p className="text-xs font-medium text-[#B89146]">{inq.service}</p>
                      )}
                      <p className="text-sm text-neutral-700">{inq.message}</p>
                      <p className="text-[11px] text-neutral-400 tabular-nums">
                        {new Date(inq.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={buildWhatsAppHref(inq.phone, `Hello ${inq.name}, thank you for contacting ${config.businessName.en}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B0B0C] text-white text-xs font-medium rounded-sm hover:bg-[#B89146] hover:text-black"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleDeleteInquiry(inq.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-sm cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: SECURITY PIN */}
        {activeTab === 'security' && (
          <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 max-w-xl space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0B0B0C]">
              Owner Dashboard PIN Protection
            </h2>
            <p className="text-sm text-neutral-600">
              Protect your Admin Dashboard with a private PIN so only you can modify photos, phone numbers, and locations on the shared public website.
            </p>
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-neutral-700">
                New PIN (4–12 characters)
              </label>
              <input
                type="password"
                value={newPinValue}
                onChange={(e) => setNewPinValue(e.target.value)}
                placeholder="Enter new PIN"
                className="w-full px-4 py-2.5 border border-neutral-300 rounded-sm text-sm"
              />
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => void handlePinToggle(true)}
                  className="px-5 py-2.5 bg-[#0B0B0C] hover:bg-[#B89146] text-white hover:text-black text-xs font-semibold rounded-sm cursor-pointer"
                >
                  {pinRequired ? 'Update PIN' : 'Enable PIN Lock'}
                </button>
                {pinRequired && (
                  <button
                    type="button"
                    onClick={() => void handlePinToggle(false)}
                    className="px-4 py-2.5 border border-neutral-300 text-xs font-medium text-neutral-700 hover:bg-neutral-100 rounded-sm cursor-pointer"
                  >
                    Disable PIN Lock
                  </button>
                )}
              </div>
              {securityMsg && <p className="text-xs font-medium text-[#B89146]">{securityMsg}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
