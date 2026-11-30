import { ArrowDown, ArrowUpRight, Check, Copy, GraduationCap, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import pasphotoImg from '../assets/pasphoto.jpeg';
import { PROFILE } from '../data/portfolioData';
import { buildWhatsAppUrl, detectDefaultWhatsAppTarget } from '../utils/portfolio';

export function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [imageError, setImageError] = useState(false);

  const defaultTarget =
    typeof navigator !== 'undefined' ? detectDefaultWhatsAppTarget(navigator.userAgent) : 'web';
  const waWebOrMobileUrl = buildWhatsAppUrl({ target: defaultTarget });
  const waAppUrl = buildWhatsAppUrl({ target: 'app' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] pt-28 pb-16 lg:pt-32 lg:pb-24 flex items-center overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 sm:-right-12 lg:right-0 top-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] lg:w-[900px] h-[550px] sm:h-[700px] lg:h-[900px] rounded-full bg-gradient-to-br from-sky-50 via-slate-50/80 to-transparent dark:from-sky-950/35 dark:via-slate-900/40 dark:to-transparent -z-10 blur-sm"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 lg:space-y-8 z-10">
            <div className="space-y-3">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-slate-500 dark:text-slate-400 uppercase block">
                Halo, Nama Saya
              </span>
              <div className="w-10 sm:w-12 h-[2.5px] bg-slate-400 dark:bg-sky-500 rounded-full" />
            </div>

            <div className="space-y-3">
              <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
                {PROFILE.name}
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-700 dark:text-slate-300 max-w-xl leading-relaxed">
                {PROFILE.tagline}
              </p>
            </div>

            <div className="pt-2 space-y-3.5">
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 flex items-center justify-center border-[1.5px] border-sky-500 dark:border-sky-400 text-sky-600 dark:text-sky-400 rounded bg-sky-50/40 dark:bg-sky-950/40 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-xs sm:text-sm font-semibold tracking-wider text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 uppercase transition-colors"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 ml-1 underline decoration-dotted transition-colors inline-flex items-center gap-1 cursor-pointer"
                  title="Salin email"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 group">
                <div className="w-8 h-8 flex items-center justify-center border-[1.5px] border-emerald-500 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 rounded bg-emerald-50/40 dark:bg-emerald-950/40 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <a
                  href={waWebOrMobileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-semibold tracking-wider text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 uppercase transition-colors tabular-nums"
                >
                  {PROFILE.phoneDisplay}
                </a>
                <a
                  href={waWebOrMobileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
                >
                  · WhatsApp Web
                </a>
                <a
                  href={waAppUrl}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium hover:underline"
                >
                  · Aplikasi WA
                </a>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                className="px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider text-white bg-slate-900 dark:bg-sky-500 dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-400 rounded-md transition-all inline-flex items-center gap-2 uppercase whitespace-nowrap shrink-0"
              >
                <span>Lihat Pengalaman</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors inline-flex items-center gap-2 uppercase whitespace-nowrap shrink-0"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative">
            <div className="relative group">
              <div className="absolute -inset-4 rounded-full border border-sky-100 dark:border-sky-900/60 -z-10" />
              <div className="absolute -inset-8 rounded-full border border-slate-100/80 dark:border-slate-800/50 -z-10" />

              <div className="w-[290px] h-[290px] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px] rounded-full overflow-hidden bg-sky-700 dark:bg-sky-900 shadow-2xl shadow-sky-950/20 dark:shadow-black/50 relative border-4 border-white dark:border-slate-800 transition-transform duration-500 group-hover:scale-[1.01]">
                {!imageError ? (
                  <img
                    src={pasphotoImg}
                    alt={`${PROFILE.name} - ${PROFILE.badge}`}
                    className="w-full h-full object-cover object-[center_18%] select-none transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-600 to-slate-800 text-white p-6 text-center">
                    <span className="font-editorial text-5xl font-bold mb-2">FL</span>
                    <span className="text-xs uppercase tracking-widest text-sky-200">{PROFILE.name}</span>
                  </div>
                )}
              </div>

              <div className="absolute -bottom-3 -left-3 sm:bottom-4 sm:-left-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-lg border border-slate-200/80 dark:border-slate-700 shadow-lg flex items-center gap-2.5 max-w-[260px]">
                <GraduationCap className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight">
                  {PROFILE.badge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
