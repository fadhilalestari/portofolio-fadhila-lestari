import { BookOpen, Building2, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="py-24 sm:py-32 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-[0.2em] text-sky-600 dark:text-sky-400 uppercase flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-sky-500 dark:text-sky-400" aria-hidden="true" />
              <span>03. Riwayat Pendidikan</span>
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Jejak Akademik &amp; Studi
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Fondasi keilmuan kefarmasian yang kini diperkuat dengan pendidikan formal bidang Sistem Informasi.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th scope="col" className="py-4 px-6 sm:px-8">
                    Periode
                  </th>
                  <th scope="col" className="py-4 px-6 sm:px-8">
                    Institusi
                  </th>
                  <th scope="col" className="py-4 px-6 sm:px-8">
                    Keterangan
                  </th>
                  <th scope="col" className="py-4 px-6 sm:px-8 text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {EDUCATION_LIST.map((edu) => (
                  <tr
                    key={edu.institution}
                    className="hover:bg-sky-50/30 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-5 px-6 sm:px-8 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400 shrink-0" aria-hidden="true" />
                        <span>{edu.period}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 sm:px-8 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <Building2 className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" aria-hidden="true" />
                        <span>{edu.institution}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 sm:px-8 text-slate-700 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-sky-500 dark:text-sky-400 shrink-0" aria-hidden="true" />
                        <span className="font-medium">{edu.program}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 sm:px-8 text-right whitespace-nowrap">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{edu.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_LIST.map((edu) => (
            <div
              key={edu.institution}
              className="p-6 sm:p-8 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-900/90 hover:border-sky-300 dark:hover:border-sky-700 hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between mb-4 gap-3">
                <span className="font-mono text-xs text-sky-600 dark:text-sky-400 font-semibold tracking-wider tabular-nums">
                  {edu.period}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{edu.level}</span>
              </div>
              <h3 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                {edu.institution}
              </h3>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{edu.program}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
