import { Activity, ArrowRight, Database, Heart, Quote } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const renderIcon = (icon: 'heart' | 'activity' | 'database') => {
    switch (icon) {
      case 'heart':
        return <Heart className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />;
      case 'activity':
        return <Activity className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />;
      case 'database':
        return <Database className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-[0.2em] text-sky-600 dark:text-sky-400 uppercase block">
              02. Tentang Saya
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Menjembatani Farmasi &amp; Teknologi Informasi
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                Biografi Singkat
              </span>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                Saya Fadhila Lestari, lulusan SMK Farmasi Majenang yang sekarang kuliah Sistem Informasi di Universitas
                Komputama. Selama 5 bulan PKL di puskesmas, saya membantu pekerjaan di ruang farmasi dan mengenal
                e-Puskesmas, sistem digital yang dipakai di sana. Dari pengalaman itu, saya jadi tertarik pada sistem
                informasi kesehatan dan bercita-cita bekerja di bagian Sistem Informasi Manajemen Rumah Sakit (SIMRS).
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-sky-50/50 dark:bg-slate-900 border border-sky-100 dark:border-slate-800"
                >
                  {renderIcon(item.icon)}
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">{item.label}</span>
                    <span className="text-xs text-slate-600 dark:text-slate-400">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950/90 text-white rounded-2xl border border-slate-800 p-8 sm:p-10 shadow-lg flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-sky-500/10 blur-2xl pointer-events-none"
            />
            <div>
              <Quote className="w-10 h-10 text-sky-400/40 mb-6" aria-hidden="true" />
              <span className="text-xs uppercase tracking-widest text-sky-400 font-bold block mb-3">
                Motto Hidup
              </span>
              <blockquote className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-wide leading-snug italic">
                {PROFILE.motto}
              </blockquote>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-300">{PROFILE.name} · Mahasiswa Sistem Informasi</span>
              <a
                href="#education"
                className="text-xs font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                <span>Pendidikan</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
