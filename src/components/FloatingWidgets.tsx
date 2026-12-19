import { STITCH_IMAGES } from '../data/assets';
import { PageRoute } from '../types';
import { SafeImage } from './Icons';

interface FloatingWidgetsProps {
  currentPage: PageRoute;
  onlineCount: number;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function FloatingWidgets({ currentPage, onlineCount, onNavigate }: FloatingWidgetsProps) {
  const mobileItems: { route: PageRoute; label: string; icon: string }[] = [
    { route: 'home', label: 'خانه', icon: 'home' },
    { route: 'store', label: 'فروشگاه', icon: 'shopping_bag' },
    { route: 'downloads', label: 'دانلود', icon: 'download' },
    { route: 'support', label: 'پشتیبانی', icon: 'support_agent' },
    { route: 'profile', label: 'پروفایل', icon: 'person' },
  ];

  return (
    <>
      {/* Desktop Floating Support Widget */}
      {currentPage !== 'support' && (
        <button
          type="button"
          onClick={() => onNavigate('support')}
          aria-label="پشتیبانی تیکتی و گزارش باگ"
          className="hidden lg:inline-flex fixed bottom-5 left-5 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-surface-glass/95 backdrop-blur-md border border-electric-purple/60 hover:border-subtle-cyan text-on-surface shadow-lg shadow-electric-purple/25 hover:shadow-subtle-cyan/30 transition-all group cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-electric-purple text-on-electric-purple flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              support_agent
            </span>
          </span>
          <span className="font-title text-label-lg whitespace-nowrap">پشتیبانی و گزارش باگ</span>
        </button>
      )}

      {/* Floating Online Members Mini-Board (Desktop) */}
      <aside
        aria-label="وضعیت اعضای آنلاین"
        className="hidden sm:flex fixed bottom-20 lg:bottom-5 right-3 lg:right-5 z-40 items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-surface-glass/95 backdrop-blur-md border border-outline-variant/80 hover:border-subtle-cyan/60 shadow-lg shadow-black/40 transition-colors cursor-pointer"
        onClick={() => onNavigate('leaderboard')}
      >
        <div className="flex items-center -space-x-2 space-x-reverse shrink-0">
          <SafeImage
            src={STITCH_IMAGES.avatarTop1}
            alt="Arya_Craft"
            className="w-7 h-7 rounded-full object-cover border border-surface-main"
          />
          <SafeImage
            src={STITCH_IMAGES.avatarTop2}
            alt="Parsa_PvP"
            className="w-7 h-7 rounded-full object-cover border border-surface-main"
          />
          <SafeImage
            src={STITCH_IMAGES.avatarTop3}
            alt="Nika_MC"
            className="w-7 h-7 rounded-full object-cover border border-surface-main"
          />
        </div>
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
            <span className="font-title text-label-sm text-on-surface-variant">اعضای آنلاین</span>
          </div>
          <span className="font-mono-telemetry text-title-md text-on-surface">
            {onlineCount.toLocaleString('en-US')}
          </span>
        </div>
      </aside>

      {/* Mobile Bottom App Bar (matching mobile Stitch exports) */}
      <nav
        aria-label="ناوبری سریع موبایل"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-main/95 backdrop-blur-lg border-t border-outline-variant/70 px-2 py-1.5 grid grid-cols-5 gap-1"
      >
        {mobileItems.map((item) => {
          const isActive = currentPage === item.route;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route, 'top')}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
                isActive
                  ? 'bg-electric-purple/20 text-subtle-cyan'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {item.icon}
              </span>
              <span className="font-title text-[11px] whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
