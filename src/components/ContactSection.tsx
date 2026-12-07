import {useState, type FormEvent} from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Share2,
  Check,
} from 'lucide-react';
import type {Language, SiteConfig} from '../types/site';
import type {UiTranslations} from '../data/translations';
import {
  buildGoogleMapsDirectionsUrl,
  buildShareWhatsAppUrl,
  buildTelHref,
  buildWhatsAppHref,
} from '../utils/contactLinks';

interface ContactSectionProps {
  config: SiteConfig;
  lang: Language;
  t: UiTranslations;
  onShareSite: () => void;
  copiedShare: boolean;
}

export function ContactSection({
  config,
  lang,
  t,
  onShareSite,
  copiedShare,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    phone: string;
    service: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError(t.contact.validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          service: service.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Submission failed');
      }
      setSubmittedPayload({
        name: name.trim(),
        phone: phone.trim(),
        service: service.trim(),
        message: message.trim(),
      });
      setName('');
      setPhone('');
      setService('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.contact.validationError);
    } finally {
      setSubmitting(false);
    }
  };

  const publicUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const buildSubmittedWhatsAppUrl = () => {
    if (!submittedPayload) return buildWhatsAppHref(config.kuwaitPhone);
    const lines = [
      `${config.businessName[lang]}`,
      `Name: ${submittedPayload.name}`,
      `Phone: ${submittedPayload.phone}`,
      submittedPayload.service ? `Service: ${submittedPayload.service}` : '',
      `Details: ${submittedPayload.message}`,
    ].filter(Boolean);
    return buildWhatsAppHref(config.kuwaitPhone, lines.join('\n'));
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#B89146]">
            {t.contact.kicker}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-[#0B0B0C] tracking-tight"
            style={{textWrap: 'balance'}}
          >
            {t.contact.title}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Direct Kuwait Contact Channels */}
          <div className="lg:col-span-5 bg-[#0B0B0C] text-white border border-neutral-800 rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-semibold text-white">
                {t.contact.directChannelsTitle}
              </h3>

              <div className="space-y-5 pt-2">
                <div className="pb-4 border-b border-neutral-800">
                  <p className="text-xs text-neutral-400">{t.contact.phoneLabel}</p>
                  <a
                    href={buildTelHref(config.kuwaitPhone)}
                    dir="ltr"
                    className="mt-1 inline-block text-xl font-semibold text-[#D4AF63] hover:text-white transition-colors tabular-nums"
                  >
                    {config.kuwaitPhone}
                  </a>
                </div>

                <div className="pb-4 border-b border-neutral-800">
                  <p className="text-xs text-neutral-400">{t.contact.locationLabel}</p>
                  <p className="mt-1 text-sm text-neutral-200">
                    {config.kuwaitCountryLabel[lang]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={buildWhatsAppHref(config.kuwaitPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#B89146] hover:bg-[#D4AF63] text-black font-semibold text-sm rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{t.actions.whatsapp}</span>
                </a>

                <a
                  href={buildTelHref(config.kuwaitPhone)}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 border border-neutral-700 hover:border-[#D4AF63] text-white hover:text-[#D4AF63] font-medium text-sm rounded-sm transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{t.actions.callNow}</span>
                </a>

                <a
                  href={buildGoogleMapsDirectionsUrl(config.kuwaitMapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 border border-neutral-800 bg-[#151517] hover:border-neutral-600 text-neutral-200 font-medium text-sm rounded-sm transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#D4AF63] shrink-0" />
                  <span>{t.actions.getDirections}</span>
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onShareSite}
                className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300 hover:text-[#D4AF63] transition-colors cursor-pointer"
              >
                {copiedShare ? (
                  <Check className="w-3.5 h-3.5 text-[#D4AF63]" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" />
                )}
                <span>{copiedShare ? t.actions.linkCopied : t.actions.copyLink}</span>
              </button>

              <a
                href={buildShareWhatsAppUrl(publicUrl, config.businessName[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#D4AF63] hover:underline"
              >
                {t.actions.shareViaWhatsapp}
              </a>
            </div>
          </div>

          {/* Right Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF9F6] border border-neutral-200 rounded-sm p-7 sm:p-9">
            <h3 className="font-display text-2xl font-semibold text-[#0B0B0C] mb-6">
              {t.contact.formTitle}
            </h3>

            {submittedPayload ? (
              <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#B89146] shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <h4 className="font-display text-xl font-semibold text-[#0B0B0C]">
                      {t.contact.submitSuccessTitle}
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {t.contact.submitSuccessBody}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildSubmittedWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B0B0C] hover:bg-[#B89146] text-white hover:text-black text-sm font-semibold rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.contact.sendAlsoWhatsapp}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="px-4 py-3 text-sm font-medium text-neutral-700 hover:text-[#0B0B0C] border border-neutral-300 rounded-sm bg-white cursor-pointer"
                  >
                    {t.contact.submitAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-neutral-700 mb-2"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-sm text-sm text-[#0B0B0C] focus:outline-none focus:border-[#B89146]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-neutral-700 mb-2"
                    >
                      {t.contact.phoneInputLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-sm text-sm text-[#0B0B0C] focus:outline-none focus:border-[#B89146]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-neutral-700 mb-2"
                  >
                    {t.contact.serviceLabel}
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-sm text-sm text-[#0B0B0C] focus:outline-none focus:border-[#B89146]"
                  >
                    <option value="">{t.contact.serviceSelectDefault}</option>
                    {config.services.map((srv) => (
                      <option key={srv.id} value={srv.title[lang]}>
                        {srv.number} · {srv.title[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-neutral-700 mb-2"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-sm text-sm text-[#0B0B0C] focus:outline-none focus:border-[#B89146] resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-sm">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center px-6 py-3.5 bg-[#0B0B0C] hover:bg-[#B89146] text-white hover:text-black text-sm font-semibold rounded-sm transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? t.actions.sending : t.actions.sendInquiry}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
