import { useEffect, useState } from 'react';
import { PageRoute } from '../types';
import { MoeinLogoMark } from './Icons';

interface NavbarProps {
  currentPage: PageRoute;
  onlineCount: number;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Navbar({ currentPage, onlineCount, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollPct(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const handleNav = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const navLinkClass = (active: boolean) =>
    `font-title text-label-lg whitespace-nowrap shrink-0 transition-colors duration-hover-snap ${
      active
        ? 'text-on-surface border-b-2 border-electric-purple pb-0.5'
        : 'text-on-surface-variant hover:text-on-surface'
    }`;

  return (
    <>
      {/* Scroll Progress Neon Bar */}
      <div
        id="scroll-progress"
        className="fixed top-0 right-0 h-0.5 bg-gradient-to-l from-electric-purple via-electric-blue to-subtle-cyan z-[60] transition-transform duration-hover-snap"
        style={{ width: `${scrollPct}%` }}
      />

      <header
        id="site-navbar"
        className="fixed top-0 inset-x-0 z-50 transition-colors duration-hover-snap bg-surface-main/80 backdrop-blur-md border-b border-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
          {/* Moein Client Logo */}
          <button
            type="button"
            onClick={() => handleNav('home', 'top')}
            className="flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-subtle-cyan rounded shrink-0 cursor-pointer"
          >
            <span className="w-9 h-9 rounded-md bg-electric-purple/20 border border-electric-purple/50 flex items-center justify-center group-hover:border-subtle-cyan transition-colors">
              <MoeinLogoMark className="w-5 h-5 text-on-surface" />
            </span>
            <span className="font-display text-title-lg text-on-surface whitespace-nowrap">معین کلاینت</span>
          </button>

          {/* Desktop Nav Links */}
          <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-6 xl:gap-gutter-xl">
            <button type="button" onClick={() => handleNav('home', 'news')} className={`${navLinkClass(false)} cursor-pointer`}>
              اخبار
            </button>
            <button type="button" onClick={() => handleNav('tournaments')} className={`${navLinkClass(currentPage === 'tournaments')} cursor-pointer`}>
              تورنمنت‌ها
            </button>
            <button type="button" onClick={() => handleNav('leaderboard')} className={`${navLinkClass(currentPage === 'leaderboard')} cursor-pointer`}>
              لیدربورد
            </button>
            <button type="button" onClick={() => handleNav('store')} className={`${navLinkClass(currentPage === 'store')} cursor-pointer`}>
              فروشگاه
            </button>
            <button type="button" onClick={() => handleNav('support')} className={`${navLinkClass(currentPage === 'support')} cursor-pointer`}>
              پشتیبانی
            </button>
            <button type="button" onClick={() => handleNav('profile')} className={`${navLinkClass(currentPage === 'profile')} cursor-pointer`}>
              پنل کاربری
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-secondary border border-outline-variant whitespace-nowrap shrink-0">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
              <span className="font-mono-telemetry text-label-sm text-on-surface-variant">
                {onlineCount.toLocaleString('en-US')} آنلاین
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleNav('downloads')}
              className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-electric-purple text-on-electric-purple font-title text-label-lg lc-btn-glow hover:bg-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                download
              </span>
              <span>دانلود</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="باز کردن منو"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-glass text-on-surface border border-outline-variant hover:border-electric-purple cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-secondary/95 backdrop-blur-lg border-b border-outline-variant px-gutter-lg py-gutter-lg">
            <nav aria-label="منوی موبایل" className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => handleNav('home', 'top')}
                className={`text-right font-title text-label-lg py-2.5 border-b border-outline-variant/40 ${currentPage === 'home' ? 'text-subtle-cyan' : 'text-on-surface'}`}
              >
                صفحه اصلی
              </button>
              <button
                type="button"
                onClick={() => handleNav('tournaments')}
                className={`text-right font-title text-label-lg py-2.5 border-b border-outline-variant/40 ${currentPage === 'tournaments' ? 'text-subtle-cyan' : 'text-on-surface'}`}
              >
                تورنمنت‌ها
              </button>
              <button
                type="button"
                onClick={() => handleNav('leaderboard')}
                className={`text-right font-title text-label-lg py-2.5 border-b border-outline-variant/40 ${currentPage === 'leaderboard' ? 'text-subtle-cyan' : 'text-on-surface'}`}
              >
                لیدربورد واچ‌تایم
              </button>
              <button
                type="button"
                onClick={() => handleNav('wheel')}
                className={`text-right font-title text-label-lg py-2.5 border-b border-outline-variant/40 ${currentPage === 'wheel' ? 'text-subtle-cyan' : 'text-on-surface'}`}
              >
                گردونه شانس
              </button>
              <button
                type="button"
                onClick={() => handleNav('store')}
                className={`text-right font-title text-label-lg py-2.5 border-b border-outline-variant/40 ${currentPage === 'store' ? 'text-subtle-cyan' : 'text-on-surface'}`}
              >
                فروشگاه و کازمتیک
              </button>
              <button
                type="button"
                onClick={() => handleNav('support')}
                className={`text-right font-title text-label-lg py-2.5 border-b border-outline-variant/40 ${currentPage === 'support' ? 'text-subtle-cyan' : 'text-on-surface'}`}
              >
                پشتیبانی تیکتی
              </button>
              <button
                type="button"
                onClick={() => handleNav('profile')}
                className={`text-right font-title text-label-lg py-2.5 border-b border-outline-variant/40 ${currentPage === 'profile' ? 'text-subtle-cyan' : 'text-on-surface'}`}
              >
                پنل کاربری
              </button>
              <button
                type="button"
                onClick={() => handleNav('downloads')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-electric-purple text-on-electric-purple font-title text-label-lg mt-2"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  download
                </span>
                <span>دانلود کلاینت</span>
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
