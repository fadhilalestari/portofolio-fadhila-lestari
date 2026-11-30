import { ArrowUp, Instagram, Mail, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { buildWhatsAppUrl, detectDefaultWhatsAppTarget } from '../utils/portfolio';

export function Footer() {
  const defaultTarget =
    typeof navigator !== 'undefined' ? detectDefaultWhatsAppTarget(navigator.userAgent) : 'web';
  const waUrl = buildWhatsAppUrl({ target: defaultTarget });

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white border-t border-slate-800 py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-800">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-sky-400 font-extrabold tracking-tighter text-2xl">{PROFILE.initials}</span>
              <span className="text-white tracking-wider text-base font-semibold uppercase">{PROFILE.name}</span>
            </div>
            <p className="text-xs text-slate-400 italic">{PROFILE.motto}</p>
          </div>

          <nav
            aria-label="Footer Navigasi"
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold tracking-wider text-slate-400 uppercase"
          >
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Fadhila"
              className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Fadhila"
              className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${PROFILE.instagramHandle}`}
              className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-pink-400 hover:bg-slate-700 transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleScrollToTop}
              className="p-2.5 rounded-full bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors ml-2 cursor-pointer"
              aria-label="Kembali ke atas"
              title="Kembali ke atas"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 {PROFILE.name}. Hak cipta dilindungi.</p>
          <p className="text-slate-400">Sistem Informasi Kesehatan · {PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
