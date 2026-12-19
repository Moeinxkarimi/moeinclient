import { useState } from 'react';
import { DOWNLOAD_ENGINES, DOWNLOAD_OS_OPTIONS, DOWNLOAD_VERSIONS } from '../data/content';

interface DownloadsPageProps {
  onShowInfo: (tag: string, title: string, body: string) => void;
}

export function DownloadsPage({ onShowInfo }: DownloadsPageProps) {
  const [selectedOsId, setSelectedOsId] = useState(DOWNLOAD_OS_OPTIONS[0].id);
  const [selectedVersion, setSelectedVersion] = useState(DOWNLOAD_VERSIONS[0].version);
  const [selectedEngine, setSelectedEngine] = useState(DOWNLOAD_ENGINES[0].id);

  const currentOs = DOWNLOAD_OS_OPTIONS.find((o) => o.id === selectedOsId) || DOWNLOAD_OS_OPTIONS[0];
  const currentVer = DOWNLOAD_VERSIONS.find((v) => v.version === selectedVersion) || DOWNLOAD_VERSIONS[0];

  return (
    <main id="download-builder" className="flex-1 pt-24 pb-20">
      {/* 1. Interactive 3-Step Configurator */}
      <section className="relative overflow-hidden py-10 lg:py-14">
        <div className="absolute inset-0 lc-hero-aura pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">
                آخرین بیلد رسمی • MOEIN LAUNCHER v3.2.14
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                مرکز دانلود و انتخاب نسخه
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                سیستم‌عامل و نسخه ماینکرفت مورد نظر خود را انتخاب کنید تا نصاب اختصاصی معین کلاینت با جاوا و مادهای بهینه‌سازی آماده دانلود شود.
              </p>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg lc-glass border border-subtle-cyan/40 self-start lg:self-auto">
              <span className="material-symbols-outlined text-subtle-cyan" aria-hidden="true">
                verified_user
              </span>
              <div className="flex flex-col">
                <span className="font-title text-label-sm text-on-surface">فایل امضاشده و امن</span>
                <span className="font-mono-telemetry text-label-sm text-subtle-cyan">JAVA 21 BUNDLED</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              {/* Step 1: OS Selection */}
              <div className="rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-headline-md text-on-surface">۱. انتخاب سیستم‌عامل</h2>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">STEP 01</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  {DOWNLOAD_OS_OPTIONS.map((os) => {
                    const active = os.id === selectedOsId;
                    return (
                      <button
                        key={os.id}
                        type="button"
                        onClick={() => setSelectedOsId(os.id)}
                        className={`text-right p-4 rounded-lg flex flex-col gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-electric-purple/20 border-2 border-electric-purple'
                            : 'bg-surface-secondary border border-outline-variant hover:border-electric-purple'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="material-symbols-outlined text-2xl text-on-surface" aria-hidden="true">
                            {os.icon}
                          </span>
                          <span
                            className={`font-mono-telemetry text-label-sm ${
                              active ? 'text-subtle-cyan' : 'text-on-surface-variant'
                            }`}
                          >
                            {os.arch}
                          </span>
                        </div>
                        <span className="font-title text-title-md text-on-surface">{os.title}</span>
                        <span className="font-body text-label-sm text-on-surface-variant">{os.subtitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Version Selection */}
              <div className="rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-headline-md text-on-surface">۲. انتخاب نسخه ماینکرفت</h2>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">STEP 02</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                  {DOWNLOAD_VERSIONS.map((v) => {
                    const active = v.version === selectedVersion;
                    return (
                      <button
                        key={v.version}
                        type="button"
                        onClick={() => setSelectedVersion(v.version)}
                        className={`p-3.5 rounded-lg flex flex-col items-start gap-1 transition-colors cursor-pointer ${
                          active
                            ? 'bg-electric-purple/20 border-2 border-electric-purple'
                            : 'bg-surface-secondary border border-outline-variant hover:border-electric-purple'
                        }`}
                      >
                        <span className="font-mono-telemetry text-title-md text-on-surface font-bold">{v.version}</span>
                        <span
                          className={`font-title text-label-sm ${
                            active
                              ? 'text-subtle-cyan'
                              : v.highlight
                                ? 'text-on-primary-container'
                                : 'text-on-surface-variant'
                          }`}
                        >
                          {v.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Mod Engine */}
              <div className="rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-headline-md text-on-surface">۳. انتخاب موتور بهینه‌ساز</h2>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">STEP 03</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                  {DOWNLOAD_ENGINES.map((eng) => {
                    const active = eng.id === selectedEngine;
                    return (
                      <button
                        key={eng.id}
                        type="button"
                        onClick={() => setSelectedEngine(eng.id)}
                        className={`p-3.5 rounded-lg text-right transition-colors cursor-pointer ${
                          active
                            ? 'bg-electric-purple/20 border-2 border-electric-purple'
                            : 'bg-surface-secondary border border-outline-variant hover:border-electric-purple'
                        }`}
                      >
                        <div className="font-title text-title-md text-on-surface">{eng.title}</div>
                        <div
                          className={`font-body text-label-sm mt-0.5 ${
                            active ? 'text-subtle-cyan' : 'text-on-surface-variant'
                          }`}
                        >
                          {eng.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Summary Sidebar */}
            <aside className="lg:col-span-4 rounded-xl lc-glass border border-electric-purple/50 p-gutter-xl flex flex-col gap-gutter-lg sticky top-24 shadow-2xl">
              <div className="flex items-center justify-between border-b border-outline-variant/60 pb-4">
                <div>
                  <span className="font-title text-label-sm text-subtle-cyan">بسته آماده دانلود</span>
                  <h2 className="font-display text-headline-md text-on-surface mt-0.5">خلاصه انتخاب شما</h2>
                </div>
                <span className="w-11 h-11 rounded-lg bg-electric-purple/20 border border-electric-purple/50 flex items-center justify-center text-on-primary-container">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    rocket_launch
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-3 text-body-md">
                <div className="flex items-center justify-between py-2 border-b border-outline-variant/40">
                  <span className="text-on-surface-variant">سیستم‌عامل:</span>
                  <span className="font-title text-on-surface">{currentOs.label}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-outline-variant/40">
                  <span className="text-on-surface-variant">نسخه ماینکرفت:</span>
                  <span className="font-mono-telemetry text-subtle-cyan font-bold">{currentVer.version}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-outline-variant/40">
                  <span className="text-on-surface-variant">موتور گرافیکی:</span>
                  <span className="font-title text-on-surface">{selectedEngine}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-outline-variant/40">
                  <span className="text-on-surface-variant">حجم فایل نصاب:</span>
                  <span className="font-mono-telemetry text-on-surface">{currentOs.size}</span>
                </div>
              </div>

              <div className="rounded-lg bg-surface-secondary/90 border border-outline-variant/60 p-3">
                <div className="font-title text-label-sm text-on-surface-variant mb-1">نام فایل خروجی:</div>
                <div className="font-mono-telemetry text-label-sm text-on-primary-container break-all">
                  {currentOs.file}
                </div>
                <p className="font-body text-label-sm text-subtle-cyan mt-2">{currentVer.note}</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'در حال آماده‌سازی فایل نصاب',
                    `${currentOs.file}`,
                    `نسخه اختصاصی معین کلاینت برای ${currentOs.label} با ماینکرفت ${currentVer.version} و موتور ${selectedEngine} آماده دریافت است.`
                  )
                }
                className="w-full py-3.5 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  download
                </span>
                <span>دانلود مستقیم نسخه انتخابی</span>
              </button>

              <p className="font-body text-label-sm text-on-surface-variant text-center">
                پس از نصب، می‌توانید تمام نسخه‌های دیگر را از داخل لانچر با یک کلیک تغییر دهید.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Recent Changelogs */}
      <section className="py-12 bg-surface-secondary/60 border-y border-outline-variant/50">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-2 mb-gutter-xl">
            <span className="font-title text-label-sm text-subtle-cyan uppercase">تغییرات و بهبودها</span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
              آخرین آپدیت‌های لانچر
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <article className="rounded-lg lc-glass lc-card-hover p-gutter-xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-telemetry text-title-md text-subtle-cyan">v3.2.14</span>
                <span className="px-2.5 py-0.5 rounded bg-electric-purple/20 border border-electric-purple/40 font-title text-label-sm text-on-primary-container">
                  جدید
                </span>
              </div>
              <h3 className="font-display text-title-lg text-on-surface">پشتیبانی کامل از 1.21.4</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                بهبود ۴۰ درصدی سرعت بارگذاری چانک‌ها در نسخه جدید، پشتیبانی از موتور شیدر Iris و رفع باگ نورپردازی شب.
              </p>
            </article>

            <article className="rounded-lg lc-glass lc-card-hover p-gutter-xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-telemetry text-title-md text-on-surface">v3.2.10</span>
                <span className="font-mono-telemetry text-label-sm text-on-surface-variant">۱۴۰۵/۰۹/۱۲</span>
              </div>
              <h3 className="font-display text-title-lg text-on-surface">استودیو نشانه‌گر ۲.۰</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                امکان طراحی Crosshair پیکسلی، همگام‌سازی خودکار پروفایل‌های HUD روی فضای ابری و افزودن کلید میانبر سریع.
              </p>
            </article>

            <article className="rounded-lg lc-glass lc-card-hover p-gutter-xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-telemetry text-title-md text-on-surface">v3.1.9</span>
                <span className="font-mono-telemetry text-label-sm text-on-surface-variant">۱۴۰۵/۰۸/۲۵</span>
              </div>
              <h3 className="font-display text-title-lg text-on-surface">بهینه‌سازی مصرف رم</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                کاهش مصرف حافظه در اجرای طولانی‌مدت مادپک‌ها و بهبود پایداری فریم‌ریت در سرورهای شلوغ Bedwars.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. System Requirements & Quick Install Guide */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-display text-headline-md text-on-surface">حداقل سیستم مورد نیاز</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-2">
              <div className="p-4 rounded-lg bg-surface-secondary/80 border border-outline-variant/60">
                <span className="font-title text-label-sm text-subtle-cyan">حداقل مشخصات</span>
                <ul className="mt-2 flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                  <li>پردازنده: Intel Core i3 / Ryzen 3</li>
                  <li>حافظه رم: ۴ گیگابایت RAM</li>
                  <li>فضای خالی: ۱ گیگابایت SSD/HDD</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-surface-secondary/80 border border-electric-purple/40">
                <span className="font-title text-label-sm text-on-primary-container">مشخصات پیشنهادی</span>
                <ul className="mt-2 flex flex-col gap-2 font-body text-body-md text-on-surface">
                  <li>پردازنده: Intel Core i5 / Ryzen 5</li>
                  <li>حافظه رم: ۸ گیگابایت RAM</li>
                  <li>کارت گرافیک: GTX 1050 یا بالاتر</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-display text-headline-md text-on-surface">راهنمای نصب سریع</h2>
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-surface-secondary/70">
                <span className="w-8 h-8 rounded-full bg-electric-purple text-on-electric-purple font-mono-telemetry text-label-lg flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <div className="font-title text-title-md text-on-surface">اجرای فایل نصاب</div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    فایل دانلودشده را اجرا کنید؛ جاوا و پیش‌نیازها به‌صورت خودکار نصب می‌شوند.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-surface-secondary/70">
                <span className="w-8 h-8 rounded-full bg-electric-blue text-on-electric-blue font-mono-telemetry text-label-lg flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <div className="font-title text-title-md text-on-surface">ورود با اکانت ماینکرفت</div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    اکانت Microsoft خود را متصل کرده و نسخه مورد نظر را روی Launch کلیک کنید.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
