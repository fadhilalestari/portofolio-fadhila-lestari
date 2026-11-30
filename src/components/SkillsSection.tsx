import { ArrowRight, Laptop, Pill, Wrench } from 'lucide-react';
import { SKILL_DETAILS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-[0.2em] text-sky-600 dark:text-sky-400 uppercase flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-sky-500 dark:text-sky-400" aria-hidden="true" />
              <span>05. Keahlian &amp; Fokus</span>
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Kompetensi &amp; Minat Belajar
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Perpaduan kompetensi dasar farmasi praktis dengan proses pembelajaran mendalam di bidang sistem informasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 hover:border-sky-300 dark:hover:border-sky-700 transition-colors space-y-4">
            <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Pill className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider block mb-1">
                Keahlian Utama #1
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Pelayanan Farmasi Dasar
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Memahami alur pelayanan kefarmasian, penyiapan obat sesuai resep dokter, pengecekan tanggal kedaluwarsa,
              penataan stok obat rapi, dan pencatatan mutasi obat harian.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Dispensing Obat</span>
              <span aria-hidden="true">·</span>
              <span>Manajemen Stok</span>
              <span aria-hidden="true">·</span>
              <span>e-Puskesmas</span>
            </div>
          </div>

          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 hover:border-sky-300 dark:hover:border-sky-700 transition-colors space-y-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 flex items-center justify-center">
              <Laptop className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider block mb-1">
                Keahlian Utama #2 (Sedang Ditempuh)
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Dasar-Dasar Sistem Informasi
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Sedang aktif mempelajari dasar-dasar sistem informasi di Universitas Komputama: logika algoritma,
              perancangan basis data, analisis alur proses bisnis kesehatan, dan arsitektur SIMRS.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Basis Data</span>
              <span aria-hidden="true">·</span>
              <span>Analisis Sistem</span>
              <span aria-hidden="true">·</span>
              <span>SIMRS</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 space-y-6">
          <h3 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white">Rincian Kompetensi</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_DETAILS.map((skill) => (
              <div
                key={skill.title}
                className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-bold text-slate-900 dark:text-white">{skill.title}</span>
                  <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 whitespace-nowrap">
                    {skill.category}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{skill.description}</p>
                <div className="flex items-center gap-3 pt-1">
                  <div className="h-1.5 flex-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-900 dark:bg-sky-400 rounded-full transition-all duration-300"
                      style={{ width: `${skill.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {skill.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Bercita-cita berkontribusi pada pengembangan sistem informasi rumah sakit (SIMRS) yang terintegrasi dan
              efisien.
            </span>
            <a
              href="#contact"
              className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 inline-flex items-center gap-1 uppercase tracking-wider whitespace-nowrap shrink-0"
            >
              <span>Hubungi Fadhila Lestari</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
