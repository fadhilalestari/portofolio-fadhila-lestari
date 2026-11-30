import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  ContactFormInput,
  detectDefaultWhatsAppTarget,
  validateContactForm,
  WhatsAppTarget,
} from '../utils/portfolio';

export function ContactSection() {
  const [waTarget, setWaTarget] = useState<WhatsAppTarget>(() => {
    if (typeof navigator === 'undefined') return 'web';
    return detectDefaultWhatsAppTarget(navigator.userAgent);
  });

  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const directWebUrl = buildWhatsAppUrl({ target: 'web' });
  const directAppUrl = buildWhatsAppUrl({ target: 'app' });
  const directCardUrl = buildWhatsAppUrl({ target: waTarget });

  const validation = useMemo(() => validateContactForm(formState), [formState]);
  const liveFormWaUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        target: waTarget,
        name: formState.name,
        email: formState.email,
        message: formState.message,
      }),
    [waTarget, formState.name, formState.email, formState.message]
  );

  const formWebUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        target: 'web',
        name: formState.name,
        email: formState.email,
        message: formState.message,
      }),
    [formState.name, formState.email, formState.message]
  );

  const formAppUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        target: 'app',
        name: formState.name,
        email: formState.email,
        message: formState.message,
      }),
    [formState.name, formState.email, formState.message]
  );

  const handleInvalidSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedUrl(null);
      return;
    }
    setErrors({});
    setSubmittedUrl(liveFormWaUrl);
  };

  const handleCopyMessage = async () => {
    const text = buildWhatsAppMessage({
      name: formState.name,
      email: formState.email,
      message: formState.message,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  };

  const targetOptions: { id: WhatsAppTarget; label: string; hint: string }[] = [
    { id: 'web', label: 'WhatsApp Web', hint: 'Langsung ke browser yang sudah login' },
    { id: 'app', label: 'Aplikasi WA', hint: 'Buka aplikasi desktop/HP langsung' },
    { id: 'wame', label: 'Link wa.me', hint: 'Tautan universal WhatsApp' },
  ];

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-[0.2em] text-sky-600 dark:text-sky-400 uppercase block">
                06. Informasi Kontak
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Mari Terhubung &amp; Berkolaborasi
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Terbuka untuk diskusi seputar sistem informasi kesehatan, peluang magang, proyek kolaboratif, maupun
              konsultasi akademik. Pilih cara membuka WhatsApp di bawah agar langsung terhubung ke nomor{' '}
              <span className="font-semibold text-slate-900 dark:text-white tabular-nums">{PROFILE.phoneDisplay}</span>{' '}
              tanpa harus login ulang.
            </p>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-emerald-200 dark:border-emerald-800/80 shadow-2xs space-y-3">
                <a
                  href={directCardUrl}
                  target={waTarget === 'app' ? undefined : '_blank'}
                  rel={waTarget === 'app' ? undefined : 'noopener noreferrer'}
                  data-testid="whatsapp-direct-card"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center border-[1.5px] border-emerald-500 text-emerald-600 dark:text-emerald-400 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/60 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Telepon / WhatsApp
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate block tabular-nums">
                      {PROFILE.phoneDisplay}
                    </span>
                  </div>
                  <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <span>Chat Sekarang</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>

                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Buka langsung via:</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={directWebUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                    >
                      WhatsApp Web
                    </a>
                    <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={directAppUrl}
                      className="font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
                    >
                      Aplikasi WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-2xs hover:border-sky-300 dark:hover:border-sky-700 transition-colors group"
              >
                <div className="w-10 h-10 flex items-center justify-center border-[1.5px] border-sky-500 text-sky-600 dark:text-sky-400 rounded-lg bg-sky-50/50 dark:bg-sky-950/50 shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Email
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors truncate block">
                    {PROFILE.email}
                  </span>
                </div>
                <span className="text-xs text-sky-600 dark:text-sky-400 font-semibold hidden sm:inline whitespace-nowrap">
                  Kirim Email
                </span>
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-2xs hover:border-pink-300 dark:hover:border-pink-700 transition-colors group"
              >
                <div className="w-10 h-10 flex items-center justify-center border-[1.5px] border-pink-500 text-pink-600 dark:text-pink-400 rounded-lg bg-pink-50/50 dark:bg-pink-950/50 shrink-0">
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Instagram
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors truncate block">
                    {PROFILE.instagramHandle}
                  </span>
                </div>
                <span className="text-xs text-pink-600 dark:text-pink-400 font-semibold hidden sm:inline whitespace-nowrap">
                  Kunjungi Profil
                </span>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-2xs">
                <div className="w-10 h-10 flex items-center justify-center border-[1.5px] border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-lg bg-slate-50 dark:bg-slate-900 shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Lokasi
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-slate-950 p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <form onSubmit={handleInvalidSubmit} noValidate className="space-y-5">
              <div>
                <h3 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white mb-1">
                  Tinggalkan Pesan via WhatsApp
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Pesan akan langsung membuka ruang obrolan WhatsApp ke {PROFILE.phoneDisplay} dengan isi pesan
                  otomatis terisi—tinggal tekan Kirim di WhatsApp agar masuk sebagai notifikasi.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Buka Menggunakan
                </span>
                <div
                  role="group"
                  aria-label="Pilih cara membuka WhatsApp"
                  className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
                >
                  {targetOptions.map((option) => {
                    const active = waTarget === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setWaTarget(option.id)}
                        data-testid={`wa-target-${option.id}`}
                        aria-pressed={active}
                        title={option.hint}
                        className={`px-2.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {targetOptions.find((o) => o.id === waTarget)?.hint}
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                >
                  Nama Lengkap *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formState.name}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Contoh: Rian Pratama"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white dark:focus:bg-slate-900 transition-all"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                >
                  Alamat Email (Opsional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formState.email}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="rian@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white dark:focus:bg-slate-900 transition-all"
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                >
                  Isi Pesan *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white dark:focus:bg-slate-900 transition-all resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {validation.valid ? (
                <a
                  href={liveFormWaUrl}
                  target={waTarget === 'app' ? undefined : '_blank'}
                  rel={waTarget === 'app' ? undefined : 'noopener noreferrer'}
                  onClick={() => {
                    setErrors({});
                    setSubmittedUrl(liveFormWaUrl);
                  }}
                  data-testid="whatsapp-submit-link"
                  className="w-full py-3.5 px-6 text-xs sm:text-sm font-bold tracking-wide text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-all flex items-center justify-center gap-2 uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <span>Kirim ke WhatsApp</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-xs sm:text-sm font-bold tracking-wide text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-all flex items-center justify-center gap-2 uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <span>Kirim ke WhatsApp</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              {submittedUrl && validation.valid && (
                <div
                  role="status"
                  data-testid="whatsapp-confirmation"
                  className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-medium text-emerald-900 dark:text-emerald-200 leading-relaxed">
                      Chat WhatsApp ke <span className="font-bold">{PROFILE.phoneDisplay}</span> dibuka dengan pesan
                      Anda. Klik <strong>Kirim (➤)</strong> di WhatsApp agar notifikasi masuk ke Fadhila.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={formWebUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-generated-link"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                    >
                      <span>Buka WhatsApp Web</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={formAppUrl}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500 text-xs font-semibold transition-colors"
                    >
                      <span>Buka Aplikasi WA</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-500 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>Pesan Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salin Pesan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
