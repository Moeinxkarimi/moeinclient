import { FormEvent, useEffect, useState } from 'react';
import { SafeImage } from '../components/Icons';
import { STITCH_IMAGES } from '../data/assets';

interface WheelPageProps {
  onShowInfo: (tag: string, title: string, body: string) => void;
}

export function WheelPage({ onShowInfo }: WheelPageProps) {
  const [notifyInput, setNotifyInput] = useState('');
  const [remainingSeconds, setRemainingSeconds] = useState(4 * 86400 + 12 * 3600 + 38 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(remainingSeconds / 86400);
  const hours = Math.floor((remainingSeconds % 86400) / 3600);
  const mins = Math.floor((remainingSeconds % 3600) / 60);

  const handleNotify = (e: FormEvent) => {
    e.preventDefault();
    const contact = notifyInput.trim() || '@MoeinClient_IR';
    setNotifyInput('');
    onShowInfo(
      'ثبت یادآور',
      'درخواست شما ثبت شد',
      `به محض بازگشایی گردونه شانس، اعلان فعال‌سازی به «${contact}» ارسال خواهد شد.`
    );
  };

  const rewards = [
    {
      title: 'باندل کیهانی سحابی',
      desc: 'شانس ویژه برای برترین‌های واچ‌تایم',
      badge: 'جایزه بزرگ',
      badgeCls: 'border-electric-purple/50 text-on-primary-container',
      image: STITCH_IMAGES.storeBundleNebula,
    },
    {
      title: 'بال‌های اژدهای سایبری',
      desc: 'بال نئونی واکنش‌گرا در تمام سرورها',
      badge: 'افسانه‌ای',
      badgeCls: 'border-subtle-cyan/50 text-subtle-cyan',
      image: STITCH_IMAGES.storeWingsCyber,
    },
    {
      title: 'شنل کسوف کهکشانی',
      desc: 'شنل متحرک با افکت ستاره‌ای',
      badge: 'حماسی',
      badgeCls: 'border-electric-blue/50 text-on-primary-container',
      image: STITCH_IMAGES.storeCloakEclipse,
    },
    {
      title: 'همراه روباه خلأ',
      desc: 'پت شناور اختصاصی در لابی و بازی',
      badge: 'ویژه',
      badgeCls: 'border-subtle-cyan/50 text-subtle-cyan',
      image: STITCH_IMAGES.storePetVoidfox,
    },
  ];

  return (
    <main id="wheel-top" className="flex-1 pt-24 pb-20">
      {/* 1. Locked Wheel Hero */}
      <section className="relative overflow-hidden py-10 lg:py-16">
        <div className="absolute inset-0 lc-hero-aura pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="rounded-2xl lc-glass border border-electric-purple/40 p-gutter-xl lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center shadow-2xl">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-surface-secondary border border-subtle-cyan/50">
                <span className="material-symbols-outlined text-subtle-cyan text-base" aria-hidden="true">
                  lock_clock
                </span>
                <span className="font-title text-label-sm text-subtle-cyan">فعلاً در دسترس نیست • در حال آماده‌سازی</span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                گردونه شانس و اهدای جوایز
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-2xl">
                بخش گردونه شانس و قرعه‌کشی جوایز روزانه معین کلاینت در حال حاضر موقتاً غیرفعال است. تیم ما در حال اتصال سیستم واچ‌تایم و جوایز جدید فصل زمستان است و به‌زودی این بخش بازگشایی می‌شود.
              </p>

              {/* Countdown */}
              <div className="grid grid-cols-3 gap-gutter-sm max-w-md pt-2">
                <div className="rounded-lg bg-surface-secondary/90 border border-outline-variant p-3 text-center">
                  <div className="font-mono-telemetry text-headline-md text-on-surface">
                    {String(days).padStart(2, '0')}
                  </div>
                  <div className="font-title text-label-sm text-subtle-cyan mt-0.5">روز</div>
                </div>
                <div className="rounded-lg bg-surface-secondary/90 border border-outline-variant p-3 text-center">
                  <div className="font-mono-telemetry text-headline-md text-on-surface">
                    {String(hours).padStart(2, '0')}
                  </div>
                  <div className="font-title text-label-sm text-subtle-cyan mt-0.5">ساعت</div>
                </div>
                <div className="rounded-lg bg-surface-secondary/90 border border-outline-variant p-3 text-center">
                  <div className="font-mono-telemetry text-headline-md text-on-surface">
                    {String(mins).padStart(2, '0')}
                  </div>
                  <div className="font-title text-label-sm text-subtle-cyan mt-0.5">دقیقه</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-4">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="px-6 py-3 rounded-md bg-surface-secondary border border-outline-variant text-on-surface-variant font-title text-label-lg inline-flex items-center gap-2 cursor-not-allowed opacity-80"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    lock
                  </span>
                  <span>چرخاندن گردونه (فعلاً غیرفعال)</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onShowInfo(
                      'شبکه‌های اجتماعی',
                      'چنل رسمی روبیکا معین کلاینت',
                      'برای دریافت زمان دقیق بازگشایی گردونه شانس و کدهای هدیه، به چنل روبیکا با آیدی @MoeinClient_IR بپیوندید.'
                    )
                  }
                  className="px-6 py-3 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow inline-flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    campaign
                  </span>
                  <span>اطلاع از بازگشایی در روبیکا</span>
                </button>
              </div>
            </div>

            {/* Locked Neon Wheel Graphic */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                <svg className="w-full h-full lc-wheel-ring opacity-55" viewBox="0 0 240 240" aria-hidden="true">
                  <circle
                    cx="120"
                    cy="120"
                    r="108"
                    fill="none"
                    stroke="rgba(124, 58, 237, 0.45)"
                    strokeWidth="6"
                    strokeDasharray="14 8"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="92"
                    fill="rgba(17, 19, 26, 0.9)"
                    stroke="rgba(6, 182, 212, 0.45)"
                    strokeWidth="2"
                  />
                  <path
                    d="M120 28 L120 212 M28 120 L212 120 M55 55 L185 185 M185 55 L55 185"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1.5"
                  />
                  <circle cx="120" cy="120" r="32" fill="#161923" stroke="rgba(124, 58, 237, 0.7)" strokeWidth="2" />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-20 h-20 rounded-full lc-glass border border-subtle-cyan/60 flex items-center justify-center shadow-2xl mb-3">
                    <span className="material-symbols-outlined text-4xl text-subtle-cyan" aria-hidden="true">
                      lock
                    </span>
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-surface-main/90 border border-electric-purple/50 font-title text-label-sm text-on-primary-container">
                    در حال ارتقای سیستم جوایز
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Upcoming Rewards Preview */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-2 mb-gutter-xl">
            <span className="font-title text-label-sm text-subtle-cyan uppercase">پیشنمایش جوایز فصل جدید</span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
              جوایزی که به‌زودی در گردونه قرار می‌گیرند
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {rewards.map((item) => (
              <article
                key={item.title}
                className="rounded-lg lc-glass lc-card-hover overflow-hidden flex flex-col h-full opacity-90"
              >
                <div className="relative aspect-square bg-surface-secondary">
                  <SafeImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded bg-surface-main/85 border font-title text-label-sm ${item.badgeCls}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-1">
                  <h3 className="font-display text-title-lg text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Notify Me Form */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="rounded-xl lc-glass border border-subtle-cyan/40 p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">یادآور بازگشایی</span>
              <h2 className="font-display text-headline-md text-on-surface">به محض فعال شدن گردونه مطلع شوید</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                آیدی روبیکا یا ایمیل خود را ثبت کنید تا اولین نفری باشید که کد شانس رایگان افتتاحیه را دریافت می‌کند.
              </p>
            </div>

            <form
              onSubmit={handleNotify}
              className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm w-full lg:w-auto"
            >
              <input
                type="text"
                value={notifyInput}
                onChange={(e) => setNotifyInput(e.target.value)}
                placeholder="@RubikaID یا ایمیل شما"
                aria-label="آیدی روبیکا یا ایمیل"
                className="w-full sm:w-64 px-4 py-3 rounded-md bg-surface-main/90 border border-outline-variant text-on-surface font-mono-telemetry text-body-md focus:border-subtle-cyan focus:outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow whitespace-nowrap cursor-pointer"
              >
                خبرم کن
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
