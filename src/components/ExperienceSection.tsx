import { Briefcase, Calendar, CircleCheck, Clock, MapPin, Monitor } from 'lucide-react';
import { PKL_TASKS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-[0.2em] text-sky-600 dark:text-sky-400 uppercase flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-sky-500 dark:text-sky-400" aria-hidden="true" />
              <span>04. Pengalaman Praktik</span>
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Praktik Kerja Lapangan (PKL)
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Pengalaman nyata menangani alur kefarmasian langsung di fasilitas kesehatan masyarakat dan mengenal sistem
            digital pelayanan.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden p-8 sm:p-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                <span>Praktik Kerja Lapangan (PKL)</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>5 bulan</span>
                </span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Puskesmas Wanareja 2
              </h3>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                <span>Kec. Wanareja, Kab. Cilacap</span>
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 tabular-nums self-start lg:self-auto">
              <Calendar className="w-4 h-4 text-sky-500 dark:text-sky-400" aria-hidden="true" />
              <span>Juni – November 2025</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Menjalankan tugas asistensi pelayanan kefarmasian di fasilitas kesehatan primer, serta mengamati dan
            mempraktikkan alur operasional pencatatan obat melalui platform digital e-Puskesmas.
          </p>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Tugas &amp; Tanggung Jawab Utama
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PKL_TASKS.map((task) => (
                <div
                  key={task}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-50/70 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 hover:bg-sky-50/40 dark:hover:bg-slate-900 hover:border-sky-200 dark:hover:border-sky-800 transition-colors"
                >
                  <CircleCheck className="w-5 h-5 text-sky-500 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">{task}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-100 dark:border-sky-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-sky-500 text-white flex items-center justify-center shrink-0">
                <Monitor className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-950 dark:text-sky-300">
                  Sistem Digital Kesehatan yang Dipelajari
                </h4>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  e-Puskesmas (Sistem Informasi Manajemen Pelayanan Kesehatan Puskesmas)
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-sky-700 dark:text-sky-300 bg-white dark:bg-slate-900 px-3.5 py-1.5 rounded-md border border-sky-200 dark:border-sky-800 self-start sm:self-auto whitespace-nowrap">
              Pengalaman Praktik Langsung
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
