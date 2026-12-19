import { PageRoute } from '../types';
import { MoeinLogoMark } from './Icons';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onShowInfo: (tag: string, title: string, body: string) => void;
}

export function Footer({ onNavigate, onShowInfo }: FooterProps) {
  return (
    <footer className="bg-surface-secondary border-t border-outline-variant/60 pt-section-sm pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-xl pb-section-sm border-b border-outline-variant/50">
          {/* Brand */}
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              className="flex items-center gap-gutter-sm w-fit cursor-pointer"
            >
              <span className="w-8 h-8 rounded bg-electric-purple/20 border border-electric-purple/50 flex items-center justify-center">
                <MoeinLogoMark className="w-4 h-4 text-on-surface" showDot={false} />
              </span>
              <span className="font-display text-title-lg text-on-surface">معین کلاینت</span>
            </button>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              فریم‌ریت دوچندان، +۶۵ ماد داخلی، پشتیبانی از تمام سیستم‌عامل‌ها و کاملاً رایگان.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-label-sm text-on-surface uppercase mb-1">دسترسی سریع</h3>
            <button
              type="button"
              onClick={() => onNavigate('home', 'news')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              اخبار
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'features')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              ویژگی‌ها
            </button>
            <button
              type="button"
              onClick={() => onNavigate('store')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              فروشگاه
            </button>
            <button
              type="button"
              onClick={() => onNavigate('downloads')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              مرکز دانلود
            </button>
            <button
              type="button"
              onClick={() => onNavigate('wheel')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              گردونه شانس
            </button>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-label-sm text-on-surface uppercase mb-1">پشتیبانی و قوانین</h3>
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              پشتیبانی تیکتی و گزارش باگ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('leaderboard')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              لیدربورد واچ‌تایم
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tournaments')}
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              جام بزرگ و تورنمنت‌ها
            </button>
            <button
              type="button"
              onClick={() =>
                onShowInfo(
                  'قوانین و حریم خصوصی',
                  'حریم خصوصی معین کلاینت',
                  'معین کلاینت به حریم خصوصی شما احترام می‌گذارد. داده‌های ارسالی تنها محدود به گزارش خطاها و سازگاری سرورهاست.'
                )
              }
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              حریم خصوصی
            </button>
            <button
              type="button"
              onClick={() =>
                onShowInfo(
                  'قوانین و حریم خصوصی',
                  'شرایط استفاده',
                  'معین کلاینت به‌صورت رایگان برای دارندگان نسخه اصلی Minecraft: Java Edition ارائه می‌شود و وابسته به Mojang یا Microsoft نیست.'
                )
              }
              className="text-right font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors w-fit cursor-pointer"
            >
              شرایط استفاده
            </button>
          </div>

          {/* Socials */}
          <div id="socials" className="flex flex-col gap-3">
            <h3 className="font-title text-label-sm text-on-surface uppercase">شبکه‌های اجتماعی</h3>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-label="دیسکورد"
                onClick={() =>
                  onShowInfo('شبکه‌های اجتماعی', 'سرور دیسکورد معین کلاینت', 'برای گفت‌وگو با بازیکنان و هماهنگی تیم‌های تورنمنت به سرور دیسکورد معین کلاینت بپیوندید.')
                }
                className="w-10 h-10 rounded bg-surface-glass border border-outline-variant hover:border-electric-purple flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  forum
                </span>
              </button>
              <button
                type="button"
                aria-label="یوتیوب"
                onClick={() =>
                  onShowInfo('شبکه‌های اجتماعی', 'کانال یوتیوب معین کلاینت', 'برای تماشای آموزش‌ها، هایلایت‌های مسابقات و معرفی آپدیت‌ها ما را در یوتیوب دنبال کنید.')
                }
                className="w-10 h-10 rounded bg-surface-glass border border-outline-variant hover:border-electric-purple flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  smart_display
                </span>
              </button>
              <button
                type="button"
                aria-label="توییتر"
                onClick={() =>
                  onShowInfo('شبکه‌های اجتماعی', 'اکانت رسمی ایکس (توییتر)', 'برای پیگیری وضعیت لحظه‌ای سرورها و اطلاعیه‌های فوری ما را در ایکس دنبال کنید.')
                }
                className="w-10 h-10 rounded bg-surface-glass border border-outline-variant hover:border-electric-purple flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  alternate_email
                </span>
              </button>
              <button
                type="button"
                aria-label="چنل روبیکا"
                onClick={() =>
                  onShowInfo(
                    'شبکه‌های اجتماعی',
                    'چنل رسمی روبیکا معین کلاینت',
                    'برای دریافت آخرین آپدیت‌ها، آموزش‌ها و ایونت‌های فارسی به چنل روبیکا با آیدی @MoeinClient_IR بپیوندید.'
                  )
                }
                className="inline-flex items-center gap-2 px-3.5 h-10 rounded bg-surface-glass border border-subtle-cyan/40 hover:border-subtle-cyan text-subtle-cyan hover:text-on-surface font-title text-label-sm transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  campaign
                </span>
                <span>چنل روبیکا</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-gutter-md font-title text-label-sm text-on-surface-variant">
          <span>© ۲۰۲۶ Moonsworth, LLC — تمامی حقوق محفوظ است.</span>
          <span>این پروژه وابسته به Mojang یا Microsoft نیست.</span>
        </div>
      </div>
    </footer>
  );
}
