import { useEffect, useRef, useState } from 'react';
import { MoeinLogoMark, SafeImage } from '../components/Icons';
import { STITCH_IMAGES } from '../data/assets';
import { NEWS_ARTICLES } from '../data/content';
import { PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onShowInfo: (tag: string, title: string, body: string) => void;
}

export function HomePage({ onNavigate, onShowInfo }: HomePageProps) {
  const [mods, setMods] = useState({
    fps: true,
    keystrokes: true,
    crosshair: true,
    zoom: false,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroBgRef = useRef<HTMLDivElement | null>(null);

  const toggleMod = (key: keyof typeof mods) => {
    setMods((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeFps = mods.fps ? 482 : 219;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    interface Particle {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      color: string;
    }

    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const init = () => {
      particles = [];
      for (let i = 0; i < 36; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2.5 + 1,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -Math.random() * 0.45 - 0.12,
          color:
            i % 3 === 0
              ? 'rgba(124, 58, 237, 0.7)'
              : i % 3 === 1
                ? 'rgba(59, 130, 246, 0.65)'
                : 'rgba(6, 182, 212, 0.6)',
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) p.y = canvas.height + 10;
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
        }
      }
      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    init();
    draw();

    const onResize = () => {
      resize();
      init();
    };

    const onScroll = () => {
      if (heroBgRef.current && window.scrollY < 900) {
        heroBgRef.current.style.transform = `translateY(${window.scrollY * 0.12}px)`;
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const modEntries: { key: keyof typeof mods; label: string }[] = [
    { key: 'fps', label: 'افزایش FPS' },
    { key: 'keystrokes', label: 'نمایش کلیدها' },
    { key: 'crosshair', label: 'نشانه‌گر سفارشی' },
    { key: 'zoom', label: 'ماد زوم' },
  ];

  return (
    <main id="top" className="flex-1">
      {/* 1. Hero Section */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
        <div ref={heroBgRef} className="absolute inset-0 pointer-events-none">
          <SafeImage
            src={STITCH_IMAGES.heroMinecraftWorld}
            alt="منظره سه‌بعدی ماینکرفت با نورپردازی بنفش و آبی نئونی"
            className="w-full h-full object-cover object-center opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-main/80 via-surface-main/70 to-surface-main" />
          <div className="absolute inset-0 lc-hero-aura" />
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col items-center text-center">
          {/* Neon Logo Emblem */}
          <div className="lc-neon-ring mb-gutter-lg w-20 h-20 rounded-xl lc-glass flex items-center justify-center border border-electric-purple/60">
            <MoeinLogoMark className="w-11 h-11 text-on-surface" />
          </div>

          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance mb-gutter-md">
            معین کلاینت
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty mb-gutter-xl">
            یک مادپک کامل و حرفه‌ای برای تمامی نسخه‌های مدرن ماینکرفت!
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-gutter-md mb-14">
            <button
              type="button"
              onClick={() => onNavigate('downloads')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-electric-purple text-on-electric-purple font-title text-label-lg lc-btn-glow hover:bg-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                download
              </span>
              <span>دانلود فوری</span>
            </button>

            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded lc-glass text-on-surface border border-outline hover:border-subtle-cyan font-title text-label-lg transition-colors duration-hover-snap"
            >
              <span className="material-symbols-outlined text-lg text-subtle-cyan" aria-hidden="true">
                tune
              </span>
              <span>مشاهده ویژگی‌ها</span>
            </a>
          </div>

          {/* Interactive Launcher Mockup */}
          <div className="w-full max-w-4xl rounded-lg lc-glass lc-launcher-glow border border-electric-purple/50 p-gutter-md md:p-gutter-lg text-right">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline-variant/70">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-electric-purple" aria-hidden="true" />
                <span className="w-3 h-3 rounded-full bg-electric-blue" aria-hidden="true" />
                <span className="w-3 h-3 rounded-full bg-subtle-cyan" aria-hidden="true" />
                <span className="font-mono-telemetry text-label-sm text-on-surface-variant mr-2">
                  MOEIN LAUNCHER v3.2.14
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono-telemetry text-label-sm text-subtle-cyan">
                  AVG {activeFps} FPS
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-success/20 text-success font-title text-label-sm">
                  آماده اجرا
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg pt-gutter-lg items-center">
              <div className="md:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-title text-label-sm text-on-surface-variant">پروفایل فعال:</span>
                  <span className="px-3 py-1 rounded bg-surface-secondary border border-electric-purple/50 font-mono-telemetry text-label-sm text-on-surface">
                    Minecraft 1.8.9 • Fabric
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  ماژول‌های بهینه‌سازی و نمایشگرها را پیش از ورود به سرورهای آنلاین یا دنیای تک‌نفره فعال کنید.
                </p>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  {modEntries.map((entry) => {
                    const isOn = mods[entry.key];
                    return (
                      <button
                        key={entry.key}
                        type="button"
                        onClick={() => toggleMod(entry.key)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded border text-right transition-colors cursor-pointer ${
                          isOn
                            ? 'bg-electric-purple/20 border-electric-purple text-on-surface'
                            : 'bg-surface-secondary border-outline-variant text-on-surface-variant'
                        }`}
                      >
                        <span className="font-title text-label-lg">{entry.label}</span>
                        <span
                          className={`font-mono-telemetry text-label-sm ${
                            isOn ? 'text-subtle-cyan' : 'text-on-surface-variant'
                          }`}
                        >
                          {isOn ? 'ON' : 'OFF'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col gap-gutter-md bg-surface-secondary/90 border border-outline-variant rounded-md p-gutter-lg">
                <div className="flex items-center justify-between">
                  <span className="font-title text-label-sm text-on-surface-variant">حافظه رم اختصاصی</span>
                  <span className="font-mono-telemetry text-label-sm text-on-surface">4.0 GB</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-main overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-electric-purple via-electric-blue to-subtle-cyan" />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onShowInfo(
                      'پیش‌نمایش لانچر',
                      'معین کلاینت 1.8.9 آماده است',
                      'برای اجرای ماینکرفت 1.8.9 با مادها و کازمتیک‌های انتخابی خود، نسخه دسکتاپ را از مرکز دانلود دریافت کنید.'
                    )
                  }
                  className="w-full py-3.5 px-5 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-display text-title-lg flex items-center justify-center gap-2 lc-btn-glow cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    play_arrow
                  </span>
                  <span>اجرای نسخه 1.8.9</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statistics Section */}
      <section className="py-section-sm lg:py-section-lg bg-surface-secondary/60 border-y border-outline-variant/50">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-lg text-on-primary-container font-mono-telemetry">01</span>
                <span className="w-11 h-11 rounded bg-electric-purple/15 border border-electric-purple/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-primary-container" aria-hidden="true">
                    bolt
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-title-lg text-on-surface">یک دانلود</h2>
                <p className="font-body text-body-md text-on-surface-variant">نصب یکپارچه و اجرای فوری</p>
              </div>
            </article>

            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-lg text-subtle-cyan font-mono-telemetry">65+</span>
                <span className="w-11 h-11 rounded bg-electric-blue/15 border border-electric-blue/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-subtle-cyan" aria-hidden="true">
                    extension
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-title-lg text-on-surface">۶۵+ ماد داخلی</h2>
                <p className="font-body text-body-md text-on-surface-variant">امکانات بی‌پایان و آماده</p>
              </div>
            </article>

            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-lg text-subtle-cyan font-mono-telemetry">2X</span>
                <span className="w-11 h-11 rounded bg-subtle-cyan/15 border border-subtle-cyan/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-subtle-cyan" aria-hidden="true">
                    speed
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-title-lg text-on-surface">۲ برابر FPS بیشتر</h2>
                <p className="font-body text-body-md text-on-surface-variant">عملکرد فوق‌العاده روان</p>
              </div>
            </article>

            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
              <div className="flex items-center justify-between">
                <span className="font-display text-headline-lg text-on-surface font-mono-telemetry">3 OS</span>
                <span className="w-11 h-11 rounded bg-electric-purple/15 border border-electric-purple/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-surface" aria-hidden="true">
                    devices
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-title-lg text-on-surface">پشتیبانی چند سیستم‌عامل</h2>
                <p className="font-body text-body-md text-on-surface-variant">ویندوز، مک‌اواس و لینوکس</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="py-section-lg bg-surface-main">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mb-12 flex flex-col gap-2">
            <span className="font-title text-label-sm text-subtle-cyan uppercase">طراحی‌شده برای اوج عملکرد</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              مهندسی‌شده برای تمام سبک‌های بازی
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              تمام مادهای ضروری، بهینه‌سازی‌های موتور بازی و ابزارهای شخصی‌سازی در یک کلاینت سبک و یکپارچه.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {/* 1. FPS Boost */}
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">482 FPS</span>
                  <span className="font-mono-telemetry text-label-sm text-success">+118%</span>
                </div>
                <div className="flex items-end gap-1.5 h-8">
                  <span className="w-1/5 h-3 rounded-sm bg-outline" />
                  <span className="w-1/5 h-4 rounded-sm bg-outline" />
                  <span className="w-1/5 h-6 rounded-sm bg-electric-blue lc-bar-anim-1" />
                  <span className="w-1/5 h-7 rounded-sm bg-electric-purple lc-bar-anim-2" />
                  <span className="w-1/5 h-8 rounded-sm bg-subtle-cyan lc-bar-anim-3" />
                </div>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">افزایش FPS</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                تا ۲ برابر فریم‌ریت بالاتر با بهینه‌سازی رندرینگ چانک‌ها و موجودیت‌ها.
              </p>
            </article>

            {/* 2. Built-in Mods */}
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant p-3 grid grid-cols-3 gap-2 items-center">
                <span className="h-7 rounded bg-electric-purple/25 border border-electric-purple/50 flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface">HUD</span>
                <span className="h-7 rounded bg-electric-blue/25 border border-electric-blue/50 flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface">PING</span>
                <span className="h-7 rounded bg-subtle-cyan/25 border border-subtle-cyan/50 flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface">CPS</span>
                <span className="h-7 rounded bg-surface-glass border border-outline-variant flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface-variant">ARMOR</span>
                <span className="h-7 rounded bg-surface-glass border border-outline-variant flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface-variant">POTION</span>
                <span className="h-7 rounded bg-electric-purple/25 border border-electric-purple/50 flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface">+60</span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">مادهای داخلی</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                بیش از ۶۵ ماد از پیش پیکربندی‌شده و آماده اجرا بدون نیاز به نصب دستی.
              </p>
            </article>

            {/* 3. Custom Cosmetics */}
            <article
              onClick={() => onNavigate('store')}
              className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full cursor-pointer"
            >
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant p-3 flex items-center justify-center gap-4">
                <span className="w-12 h-12 rounded-full bg-electric-purple/20 border border-electric-purple flex items-center justify-center lc-neon-ring">
                  <span className="material-symbols-outlined text-on-primary-container" aria-hidden="true">
                    auto_awesome
                  </span>
                </span>
                <div className="flex flex-col text-right">
                  <span className="font-title text-label-lg text-on-surface">بال‌های نئونی</span>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">ANIMATED</span>
                </div>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">کازمتیک‌های اختصاصی</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                با شنل‌ها، بال‌های متحرک، کلاه‌ها و ایموت‌های ویژه در تمام لابی‌ها بدرخشید.
              </p>
            </article>

            {/* 4. Performance Optimization */}
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant p-3 flex flex-col justify-center gap-2">
                <div className="flex justify-between font-mono-telemetry text-label-sm">
                  <span className="text-on-surface-variant">FRAME PACING</span>
                  <span className="text-subtle-cyan">2.1 ms</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-main overflow-hidden">
                  <div className="w-4/5 h-full bg-gradient-to-r from-electric-blue to-subtle-cyan rounded-full" />
                </div>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">بهینه‌سازی عملکرد</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                مدیریت هوشمند حافظه و کاهش تاخیر ورودی برای حذف کامل لگ و افت فریم.
              </p>
            </article>

            {/* 5. Multiple Minecraft Versions */}
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant p-3 flex flex-wrap items-center justify-center gap-2">
                <span className="px-2.5 py-1 rounded bg-surface-glass border border-outline-variant font-mono-telemetry text-label-sm text-on-surface-variant">1.8.9</span>
                <span className="px-2.5 py-1 rounded bg-surface-glass border border-outline-variant font-mono-telemetry text-label-sm text-on-surface-variant">1.12.2</span>
                <span className="px-2.5 py-1 rounded bg-electric-blue/20 border border-electric-blue font-mono-telemetry text-label-sm text-on-surface">1.20.4</span>
                <span className="px-2.5 py-1 rounded bg-electric-purple/25 border border-electric-purple font-mono-telemetry text-label-sm text-on-surface">1.21.4</span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">پشتیبانی از نسخه‌ها</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                جابه‌جایی سریع بین نسخه کلاسیک 1.8.9 و جدیدترین نسخه‌های مدرن ماینکرفت.
              </p>
            </article>

            {/* 6. Custom Crosshairs */}
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant flex items-center justify-center">
                <svg className="w-12 h-12 text-subtle-cyan lc-reticle-spin" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <circle cx="24" cy="24" r="10" className="text-electric-purple" />
                  <line x1="24" y1="6" x2="24" y2="16" />
                  <line x1="24" y1="32" x2="24" y2="42" />
                  <line x1="6" y1="24" x2="16" y2="24" />
                  <line x1="32" y1="24" x2="42" y2="24" />
                  <circle cx="24" cy="24" r="2" fill="currentColor" />
                </svg>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">نشانه‌گرهای سفارشی</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                طراحی نشانه‌گرهای دقیق پیکسلی با تنظیم رنگ، ضخامت و تغییر رنگ روی هدف.
              </p>
            </article>

            {/* 7. Keystrokes Display */}
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant p-2 flex flex-col items-center justify-center gap-1.5" dir="ltr">
                <div className="w-7 h-7 rounded border flex items-center justify-center font-mono-telemetry text-label-sm lc-key-active">W</div>
                <div className="flex gap-1.5">
                  <div className="w-7 h-7 rounded bg-surface-glass border border-outline-variant flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface-variant">A</div>
                  <div className="w-7 h-7 rounded bg-surface-glass border border-outline-variant flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface-variant">S</div>
                  <div className="w-7 h-7 rounded bg-surface-glass border border-outline-variant flex items-center justify-center font-mono-telemetry text-label-sm text-on-surface-variant">D</div>
                </div>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">نمایش کلیدهای فشرده</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                نمایشگر حرفه‌ای WASD و نرخ کلیک (CPS) روی صفحه برای استریمرها و بازیکنان PvP.
              </p>
            </article>

            {/* 8. Zoom Mod */}
            <article className="lc-glass lc-card-hover rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="h-24 rounded bg-surface-secondary border border-outline-variant flex items-center justify-center gap-3">
                <span className="material-symbols-outlined text-subtle-cyan text-3xl" aria-hidden="true">
                  zoom_in
                </span>
                <span className="font-mono-telemetry text-label-lg text-on-surface">4.0x SMOOTH</span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">ماد زوم سینمایی</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                بزرگ‌نمایی نرم و سینمایی دوربین با اسکرول ماوس و حرکت روان تصویر.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Showcase Section */}
      <section className="py-section-lg bg-surface-secondary/40 border-y border-outline-variant/50">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-20">
          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-title text-label-sm text-on-primary-container uppercase">گیم‌پلی رقابتی</span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                ساخته‌شده برای نبردهای روان و پرسرعت
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                چه در حال پل‌زدن در Bedwars باشید و چه در دوئل‌های رنکد، معین کلاینت فریم‌تایم را ثابت و تاخیر ورودی را در کمترین حد نگه می‌دارد.
              </p>
              <div className="flex items-center gap-gutter-lg pt-2">
                <div>
                  <div className="font-mono-telemetry text-title-lg text-subtle-cyan">0.4ms</div>
                  <div className="font-title text-label-sm text-on-surface-variant">تاخیر ورودی</div>
                </div>
                <div>
                  <div className="font-mono-telemetry text-title-lg text-on-primary-container">240Hz+</div>
                  <div className="font-title text-label-sm text-on-surface-variant">آماده مانیتورهای گیمینگ</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-lg overflow-hidden border border-electric-purple/40 shadow-2xl lc-card-hover">
                <SafeImage
                  src={STITCH_IMAGES.showcaseGameplayPvp}
                  alt="اسکرین‌شات گیم‌پلی رقابتی ماینکرفت با شیدرهای نئونی"
                  className="w-full h-72 md:h-96 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="rounded-lg lc-glass border border-electric-blue/40 p-gutter-lg shadow-2xl lc-card-hover">
                <div className="flex items-center justify-between pb-gutter-md border-b border-outline-variant/60 mb-gutter-md">
                  <span className="font-display text-title-lg text-on-surface">منوی مادهای داخل بازی</span>
                  <span className="px-2.5 py-1 rounded bg-electric-blue/20 text-subtle-cyan font-mono-telemetry text-label-sm">
                    RIGHT SHIFT
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {[
                    { name: 'ToggleSprint', desc: 'حرکت خودکار', badge: 'فعال', cls: 'bg-success/20 text-success' },
                    { name: 'ArmorStatus', desc: 'وضعیت زره', badge: 'فعال', cls: 'bg-success/20 text-success' },
                    { name: 'Waypoints', desc: 'نشانگرهای نقشه', badge: 'روشن', cls: 'bg-electric-blue/20 text-subtle-cyan' },
                    { name: 'Freelook', desc: 'دوربین آزاد', badge: 'فعال', cls: 'bg-success/20 text-success' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="p-3 rounded bg-surface-secondary border border-electric-purple/30 flex items-center justify-between"
                    >
                      <div>
                        <div className="font-title text-title-md text-on-surface">{item.name}</div>
                        <div className="font-title text-label-sm text-on-surface-variant">{item.desc}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded font-title text-label-sm ${item.cls}`}>
                        {item.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-gutter-md">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">رابط کاربری ماژولار</span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                رابط مدرن و کاملاً قابل شخصی‌سازی
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                بدون خروج از بازی، جایگاه، اندازه و رنگ تمام ویجت‌های HUD را به‌صورت زنده تنظیم کنید و برای هر سرور پروفایل جداگانه ذخیره نمایید.
              </p>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">فروشگاه معین</span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                کازمتیک‌ها و ایموت‌های نسل جدید
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                بال‌های درخشان، شنل‌های ذره‌دار و ایموت‌های اختصاصی را مجهز کنید تا برای میلیون‌ها بازیکن معین کلاینت در سراسر جهان نمایش داده شوند.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('store')}
                className="w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded bg-surface-secondary border border-subtle-cyan/50 hover:border-subtle-cyan text-subtle-cyan font-title text-label-lg transition-colors cursor-pointer"
              >
                <span>مشاهده فروشگاه</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-lg overflow-hidden border border-subtle-cyan/40 shadow-2xl lc-card-hover">
                <SafeImage
                  src={STITCH_IMAGES.showcaseCosmetics}
                  alt="کاراکتر ماینکرفت با بال‌های نئونی بنفش و فیروزه‌ای"
                  className="w-full h-72 md:h-96 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="rounded-lg overflow-hidden border border-electric-purple/40 shadow-2xl lc-card-hover">
                <SafeImage
                  src={STITCH_IMAGES.showcaseEnvironments}
                  alt="دره کوهستانی ماینکرفت با شیدر و شفق قطبی"
                  className="w-full h-72 md:h-96 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-gutter-md">
              <span className="font-title text-label-sm text-on-primary-container uppercase">پشتیبانی از شیدرها</span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                هر بایوم، هر دنیای ماینکرفت
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                از سرورهای سروایول و اسکای‌بلاک گرفته تا ماجراجویی‌های مادشده؛ از پشتیبانی کامل شیدرهای Iris و OptiFine با بالاترین سرعت لذت ببرید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Operating Systems Download Section */}
      <section id="download" className="py-section-lg bg-surface-main">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2">
            <span className="font-title text-label-sm text-subtle-cyan uppercase">لانچر چندپلتفرمه</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              دانلود برای سیستم‌عامل شما
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              یک فایل نصاب سبک با مدیریت خودکار جاوا و دریافت آنی آخرین آپدیت‌ها.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="lc-glass lc-card-hover rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-14 h-14 rounded-md bg-electric-blue/15 border border-electric-blue/40 flex items-center justify-center">
                  <svg className="w-7 h-7 text-electric-blue" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.25L21 2.9V11.5H11.5V4.25ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21.1L11.5 19.75V12.5Z" />
                  </svg>
                </div>
                <h3 className="font-display text-headline-md text-on-surface">ویندوز (Windows)</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  نصاب ۶۴ بیتی اختصاصی برای ویندوز ۱۰ و ۱۱ با شتاب‌دهی سخت‌افزاری گرافیک.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'فایل نصاب آماده است',
                    'دانلود برای ویندوز',
                    'بسته نصب (Moein Client v3.2.14.exe) آماده دریافت است. پس از دانلود، فایل را اجرا کنید تا ماینکرفت با بیش از ۶۵ ماد داخلی اجرا شود.'
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  download
                </span>
                <span>دانلود نسخه ویندوز</span>
              </button>
            </article>

            <article className="lc-glass lc-card-hover rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-14 h-14 rounded-md bg-electric-purple/15 border border-electric-purple/40 flex items-center justify-center">
                  <svg className="w-7 h-7 text-on-surface" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.5 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.3.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.8-2.2-3.4ZM14.5 6.3c.6-.7 1-1.7.9-2.7-.8 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6.9.1 1.9-.5 2.5-1.2Z" />
                  </svg>
                </div>
                <h3 className="font-display text-headline-md text-on-surface">مک‌اواس (macOS)</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  نسخه یونیورسال بهینه برای پردازنده‌های Apple Silicon (M1 تا M4) و اینتل.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'فایل نصاب آماده است',
                    'دانلود برای مک‌اواس',
                    'بسته نصب (Moein Client v3.2.14.dmg) آماده دریافت است. پس از دانلود، فایل را اجرا کنید تا ماینکرفت با بیش از ۶۵ ماد داخلی اجرا شود.'
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  download
                </span>
                <span>دانلود نسخه مک‌اواس</span>
              </button>
            </article>

            <article className="lc-glass lc-card-hover rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-14 h-14 rounded-md bg-subtle-cyan/15 border border-subtle-cyan/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-subtle-cyan text-3xl" aria-hidden="true">
                    terminal
                  </span>
                </div>
                <h3 className="font-display text-headline-md text-on-surface">لینوکس (Linux)</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  پکیج پرتابل AppImage سازگار با اوبونتو، فدورا، آرچ لینوکس و SteamOS.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'فایل نصاب آماده است',
                    'دانلود برای لینوکس',
                    'بسته نصب (Moein Client v3.2.14.AppImage) آماده دریافت است. پس از دانلود، فایل را اجرا کنید تا ماینکرفت با بیش از ۶۵ ماد داخلی اجرا شود.'
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  download
                </span>
                <span>دانلود نسخه لینوکس</span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 6. News Section */}
      <section id="news" className="py-section-lg bg-surface-secondary/50 border-t border-outline-variant/50">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-12">
            <div className="flex flex-col gap-2">
              <span className="font-title text-label-sm text-on-primary-container uppercase">تازه‌های کلاینت</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                آخرین اخبار و آپدیت‌ها
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tournaments')}
              className="font-title text-label-lg text-subtle-cyan hover:text-on-surface transition-colors cursor-pointer"
            >
              مشاهده تورنمنت زمستانی ←
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="lc-glass lc-card-hover rounded-md overflow-hidden flex flex-col h-full"
              >
                <SafeImage
                  src={article.image}
                  alt={article.alt}
                  className="w-full h-48 object-cover"
                />
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-0.5 rounded font-title text-label-sm ${article.badgeClass}`}>
                        {article.category}
                      </span>
                      <span className="font-title text-label-sm text-on-surface-variant">{article.date}</span>
                    </div>
                    <h3 className="font-title text-title-lg text-on-surface">{article.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{article.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onShowInfo(`${article.category} • ${article.date}`, article.title, article.fullBody)
                    }
                    className="inline-flex items-center gap-1.5 font-title text-label-lg text-subtle-cyan hover:text-on-surface text-right w-fit cursor-pointer"
                  >
                    <span>ادامه مطلب</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      arrow_back
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final Call To Action */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-t border-outline-variant/60">
        <div className="absolute inset-0 lc-cta-gradient pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            آماده ارتقای بازی هستید؟
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
            ماینکرفت را مثل همیشه تجربه نکنید؛ قدرت معین کلاینت را همین حالا امتحان کنید.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('downloads')}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              download
            </span>
            <span>دانلود معین کلاینت</span>
          </button>
        </div>
      </section>
    </main>
  );
}
