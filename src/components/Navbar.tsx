import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { buildWhatsAppUrl, detectDefaultWhatsAppTarget, ThemeMode } from '../utils/portfolio';

interface NavbarProps {
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  activeSection: string;
}

export function Navbar({ theme, onSetTheme, activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const defaultTarget =
    typeof navigator !== 'undefined' ? detectDefaultWhatsAppTarget(navigator.userAgent) : 'web';
  const waDirectUrl = buildWhatsAppUrl({ target: defaultTarget });

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#home"
          className="flex items-center gap-2 group whitespace-nowrap shrink-0 text-slate-900 dark:text-white font-bold tracking-tight text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
        >
          <span className="text-sky-600 dark:text-sky-400 font-extrabold tracking-tighter text-2xl group-hover:scale-105 transition-transform">
            {PROFILE.initials}
          </span>
          <span className="text-slate-900 dark:text-slate-100 tracking-wider text-sm sm:text-base font-semibold uppercase">
            {PROFILE.name}
          </span>
        </a>

        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-widest uppercase"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded ${
                  isActive
                    ? 'text-sky-600 dark:text-sky-400 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-500 dark:bg-sky-400 rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Pilih tema tampilan"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0"
          >
            <button
              type="button"
              onClick={() => onSetTheme('light')}
              data-testid="theme-light-btn"
              aria-label="Mode Terang"
              aria-pressed={theme === 'light'}
              title="Mode Terang"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                theme === 'light'
                  ? 'bg-white text-amber-600 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Terang</span>
            </button>
            <button
              type="button"
              onClick={() => onSetTheme('dark')}
              data-testid="theme-dark-btn"
              aria-label="Mode Gelap"
              aria-pressed={theme === 'dark'}
              title="Mode Gelap"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                theme === 'dark'
                  ? 'bg-slate-800 text-sky-400 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Gelap</span>
            </button>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-wider text-white bg-slate-900 dark:bg-sky-500 dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-400 rounded-md transition-colors whitespace-nowrap shrink-0 uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span>Hubungi Saya</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 py-5 space-y-4">
          <nav aria-label="Navigasi Seluler" className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`py-2 px-3 rounded-md text-sm font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2.5">
            <a
              href={waDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="w-full py-2.5 px-4 text-center text-xs font-bold tracking-wider uppercase rounded-md bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
            >
              Chat WhatsApp ({PROFILE.phoneDisplay})
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
