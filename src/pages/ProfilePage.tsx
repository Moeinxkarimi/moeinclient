import { useState } from 'react';
import { SafeImage } from '../components/Icons';
import { STITCH_IMAGES } from '../data/assets';
import { INITIAL_ORDERS } from '../data/content';
import { LockerItem, PageRoute, TicketItem } from '../types';

interface ProfilePageProps {
  lockerItems: LockerItem[];
  tickets: TicketItem[];
  onToggleEquip: (id: string) => void;
  onNavigate: (page: PageRoute) => void;
  onShowInfo: (tag: string, title: string, body: string) => void;
}

type PanelTab = 'locker' | 'profiles' | 'connections' | 'history';

export function ProfilePage({
  lockerItems,
  tickets,
  onToggleEquip,
  onNavigate,
  onShowInfo,
}: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>('locker');
  const [selectedProfile, setSelectedProfile] = useState<'bedwars' | 'smp'>('bedwars');
  const [profileMods, setProfileMods] = useState({
    fps: true,
    keystrokes: true,
    crosshair: true,
    replay: false,
  });

  const equippedCount = lockerItems.filter((item) => item.equipped).length;

  const handleCopyProfile = () => {
    const url = `${window.location.origin}/#profile/Arya_Craft`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    onShowInfo(
      'لینک کپی شد',
      'پروفایل عمومی Arya_Craft',
      'لینک پروفایل کاربری شما در کلیپ‌بورد کپی شد و آماده اشتراک‌گذاری با دوستان است.'
    );
  };

  return (
    <main id="profile-top" className="flex-1 pt-24 pb-20">
      {/* 1. Profile Banner & KPIs */}
      <section className="relative overflow-hidden py-gutter-xl">
        <div className="absolute inset-0 lc-hero-aura pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="rounded-xl lc-glass border border-electric-purple/40 p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-electric-purple shadow-lg shadow-electric-purple/30 shrink-0">
                <SafeImage
                  src={STITCH_IMAGES.avatarTop1}
                  alt="آواتار Arya_Craft"
                  className="w-full h-full object-cover"
                />
                <span
                  className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 rounded-full bg-success border-2 border-surface-main"
                  title="آنلاین"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-headline-lg text-on-surface font-mono-telemetry">Arya_Craft</h1>
                  <span className="px-3 py-1 rounded-full bg-electric-purple/25 border border-electric-purple/60 font-title text-label-sm text-on-primary-container">
                    حامی الماسی • VIP+
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-body-md text-on-surface-variant">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                    <span>
                      در حال بازی • <span className="font-mono-telemetry text-subtle-cyan">Bedwars 1.8.9</span>
                    </span>
                  </span>
                  <span className="text-outline">•</span>
                  <span className="font-mono-telemetry text-label-sm">UID: MC-948201</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyProfile}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-surface-secondary border border-outline-variant hover:border-subtle-cyan text-on-surface font-title text-label-lg transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  share
                </span>
                <span>کپی لینک پروفایل</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('store')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  shopping_bag
                </span>
                <span>خرید کازمتیک جدید</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="rounded-lg lc-glass p-gutter-lg flex items-center justify-between gap-3">
              <div>
                <div className="font-title text-label-sm text-on-surface-variant">ساعات بازی با معین کلاینت</div>
                <div className="font-mono-telemetry text-headline-md text-on-surface mt-1">348h 20m</div>
              </div>
              <span className="w-11 h-11 rounded-lg bg-electric-purple/20 border border-electric-purple/40 flex items-center justify-center text-on-primary-container shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  stadia_controller
                </span>
              </span>
            </div>

            <div className="rounded-lg lc-glass p-gutter-lg flex items-center justify-between gap-3">
              <div>
                <div className="font-title text-label-sm text-on-surface-variant">واچ‌تایم ماهانه</div>
                <div className="font-mono-telemetry text-headline-md text-subtle-cyan mt-1">142h 15m</div>
              </div>
              <span className="w-11 h-11 rounded-lg bg-subtle-cyan/20 border border-subtle-cyan/40 flex items-center justify-center text-subtle-cyan shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  schedule
                </span>
              </span>
            </div>

            <div className="rounded-lg lc-glass p-gutter-lg flex items-center justify-between gap-3">
              <div>
                <div className="font-title text-label-sm text-on-surface-variant">کازمتیک‌های فعال</div>
                <div className="font-mono-telemetry text-headline-md text-on-surface mt-1">
                  {equippedCount} / {lockerItems.length}
                </div>
              </div>
              <span className="w-11 h-11 rounded-lg bg-electric-blue/20 border border-electric-blue/40 flex items-center justify-center text-on-surface shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  auto_awesome
                </span>
              </span>
            </div>

            <div className="rounded-lg lc-glass p-gutter-lg flex items-center justify-between gap-3">
              <div>
                <div className="font-title text-label-sm text-on-surface-variant">موجودی سکه معین</div>
                <div className="font-mono-telemetry text-headline-md text-success mt-1">2,450 MC</div>
              </div>
              <span className="w-11 h-11 rounded-lg bg-success/20 border border-success/40 flex items-center justify-center text-success shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  toll
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tabbed Workspace */}
      <section className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl pt-gutter-md">
        <div
          role="tablist"
          aria-label="بخش‌های پنل کاربری"
          className="flex flex-wrap items-center gap-2.5 pb-gutter-lg border-b border-outline-variant/60"
        >
          {(
            [
              { id: 'locker', label: 'کمد کازمتیک‌ها', icon: 'checkroom' },
              { id: 'profiles', label: 'پروفایل‌های بازی و مادها', icon: 'tune' },
              { id: 'connections', label: 'حساب‌های متصل', icon: 'link' },
              { id: 'history', label: 'سفارش‌ها و تیکت‌ها', icon: 'receipt_long' },
            ] as { id: PanelTab; label: string; icon: string }[]
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-lg font-title text-label-lg inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-electric-purple text-on-electric-purple'
                    : 'bg-surface-secondary border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Cosmetic Locker */}
        {activeTab === 'locker' && (
          <div className="pt-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-headline-md text-on-surface">کمد کازمتیک‌های شما</h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  آیتم‌های زیر روی اکانت <span className="font-mono-telemetry text-subtle-cyan">Arya_Craft</span> فعال هستند؛ با یک کلیک آن‌ها را در بازی مجهز یا غیرفعال کنید.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('wheel')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-secondary border border-outline-variant hover:border-electric-purple font-title text-label-lg text-on-surface transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base text-subtle-cyan" aria-hidden="true">
                  casino
                </span>
                <span>گردونه شانس جوایز</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {lockerItems.map((item) => (
                <article
                  key={item.id}
                  className={`rounded-xl lc-glass overflow-hidden flex flex-col lc-card-hover ${
                    item.equipped ? 'border-2 border-electric-purple/70' : 'border border-outline-variant/60'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <span
                      className={`absolute top-3 right-3 px-3 py-1 rounded-full font-title text-label-sm ${
                        item.equipped
                          ? 'bg-electric-purple text-on-electric-purple'
                          : 'bg-surface-secondary/90 border border-outline-variant text-on-surface-variant'
                      }`}
                    >
                      {item.equipped ? 'مجهز شده' : 'در کمد'}
                    </span>
                  </div>
                  <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div
                        className={`font-title text-label-sm ${
                          item.equipped ? 'text-subtle-cyan' : 'text-on-surface-variant'
                        }`}
                      >
                        {item.meta}
                      </div>
                      <h3 className="font-display text-title-lg text-on-surface mt-1">{item.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleEquip(item.id)}
                      className={`w-full py-2.5 rounded font-title text-label-lg transition-colors cursor-pointer ${
                        item.equipped
                          ? 'bg-surface-secondary border border-electric-purple/60 hover:bg-electric-purple/20 text-on-surface'
                          : 'bg-electric-purple hover:bg-primary text-on-electric-purple'
                      }`}
                    >
                      {item.equipped ? 'برداشتن از کاراکتر' : 'مجهز کردن'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Profiles */}
        {activeTab === 'profiles' && (
          <div className="pt-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <h2 className="font-display text-headline-md text-on-surface mb-1">پروفایل‌های ذخیره‌شده</h2>
              <button
                type="button"
                onClick={() => setSelectedProfile('bedwars')}
                className={`p-4 rounded-xl text-right flex items-center justify-between transition-colors cursor-pointer ${
                  selectedProfile === 'bedwars'
                    ? 'bg-electric-purple/20 border-2 border-electric-purple'
                    : 'bg-surface-secondary border border-outline-variant hover:border-electric-purple'
                }`}
              >
                <div>
                  <div className="font-title text-title-md text-on-surface">Bedwars Competitive</div>
                  <div className="font-mono-telemetry text-label-sm text-subtle-cyan mt-0.5">
                    1.8.9 • Moein + OptiFine
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-electric-purple text-on-electric-purple font-title text-label-sm">
                  پیش‌فرض
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedProfile('smp')}
                className={`p-4 rounded-xl text-right flex items-center justify-between transition-colors cursor-pointer ${
                  selectedProfile === 'smp'
                    ? 'bg-electric-purple/20 border-2 border-electric-purple'
                    : 'bg-surface-secondary border border-outline-variant hover:border-electric-purple'
                }`}
              >
                <div>
                  <div className="font-title text-title-md text-on-surface">SMP &amp; Shaders</div>
                  <div className="font-mono-telemetry text-label-sm text-on-surface-variant mt-0.5">
                    1.21.4 • Moein + Fabric (Iris)
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">
                  chevron_left
                </span>
              </button>
            </div>

            <div className="lg:col-span-7 rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-title-lg text-on-surface">تنظیمات مادهای پروفایل</h3>
                <span className="font-mono-telemetry text-label-sm text-subtle-cyan">
                  {selectedProfile === 'bedwars' ? 'Bedwars Competitive (1.8.9)' : 'SMP & Shaders (1.21.4)'}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {(
                  [
                    {
                      key: 'fps',
                      title: 'بهینه‌ساز FPS و رندر چانک‌ها',
                      desc: 'افزایش نرخ فریم در لابی‌ها و مپ‌های شلوغ',
                    },
                    {
                      key: 'keystrokes',
                      title: 'نمایشگر کلیدها و CPS (Keystrokes)',
                      desc: 'نمایش زنده کلیدهای WASD و سرعت کلیک',
                    },
                    {
                      key: 'crosshair',
                      title: 'نشانه‌گر سفارشی (Crosshair Pro)',
                      desc: 'نقطه هدف داینامیک با تغییر رنگ هنگام نشانه روی بازیکن',
                    },
                    {
                      key: 'replay',
                      title: 'ماد ضبط بازی (Replay Mod)',
                      desc: 'ذخیره خودکار مسابقات برای ساخت هایلایت',
                    },
                  ] as const
                ).map((mod) => (
                  <label
                    key={mod.key}
                    className="flex items-center justify-between p-3.5 rounded-lg bg-surface-secondary/70 border border-outline-variant/50 cursor-pointer"
                  >
                    <div>
                      <div className="font-title text-title-md text-on-surface">{mod.title}</div>
                      <div className="font-body text-label-sm text-on-surface-variant">{mod.desc}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={profileMods[mod.key]}
                      onChange={() =>
                        setProfileMods((prev) => ({
                          ...prev,
                          [mod.key]: !prev[mod.key],
                        }))
                      }
                      className="w-5 h-5 rounded bg-surface-main border-outline text-electric-purple focus:ring-electric-purple accent-electric-purple"
                    />
                  </label>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onShowInfo(
                      'همگام‌سازی موفق',
                      'پروفایل ذخیره شد',
                      `تنظیمات مادهای پروفایل ${selectedProfile === 'bedwars' ? 'Bedwars Competitive' : 'SMP & Shaders'} با لانچر دسکتاپ شما همگام‌سازی شد.`
                    )
                  }
                  className="px-6 py-2.5 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
                >
                  ذخیره و همگام‌سازی با لانچر
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Linked Accounts */}
        {activeTab === 'connections' && (
          <div className="pt-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="rounded-xl lc-glass p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-lg bg-success/20 border border-success/40 flex items-center justify-center text-success">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    verified_user
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-success/20 text-success font-title text-label-sm">
                  متصل و تاییدشده
                </span>
              </div>
              <div>
                <h3 className="font-display text-title-lg text-on-surface">اکانت ماینکرفت (Microsoft)</h3>
                <p className="font-mono-telemetry text-body-md text-subtle-cyan mt-1">Arya_Craft</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onShowInfo('همگام‌سازی', 'اکانت ماینکرفت', 'اکانت ماینکرفت با موفقیت بررسی و به‌روزرسانی شد.')
                }
                className="w-full py-2.5 rounded bg-surface-secondary border border-outline-variant hover:border-electric-purple font-title text-label-lg text-on-surface cursor-pointer"
              >
                همگام‌سازی اسکین و UUID
              </button>
            </div>

            <div className="rounded-xl lc-glass p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-lg bg-subtle-cyan/20 border border-subtle-cyan/40 flex items-center justify-center text-subtle-cyan">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    campaign
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-subtle-cyan/20 text-subtle-cyan font-title text-label-sm">
                  متصل
                </span>
              </div>
              <div>
                <h3 className="font-display text-title-lg text-on-surface">حساب روبیکا (واچ‌تایم)</h3>
                <p className="font-mono-telemetry text-body-md text-on-surface-variant mt-1">@Arya_MC</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'حساب روبیکا',
                    'اتصال فعال',
                    'حساب روبیکای شما برای ثبت امتیاز واچ‌تایم در لیدربورد فعال است.'
                  )
                }
                className="w-full py-2.5 rounded bg-surface-secondary border border-outline-variant hover:border-subtle-cyan font-title text-label-lg text-on-surface cursor-pointer"
              >
                تغییر آیدی روبیکا
              </button>
            </div>

            <div className="rounded-xl lc-glass p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-lg bg-electric-purple/20 border border-electric-purple/40 flex items-center justify-center text-on-primary-container">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    forum
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-secondary border border-outline-variant text-on-surface-variant font-title text-label-sm">
                  اختیاری
                </span>
              </div>
              <div>
                <h3 className="font-display text-title-lg text-on-surface">دیسکورد (تورنمنت‌ها)</h3>
                <p className="font-mono-telemetry text-body-md text-on-surface-variant mt-1">متصل نشده</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'اتصال دیسکورد',
                    'آماده اتصال',
                    'پنجره اتصال حساب دیسکورد برای هماهنگی تیم‌های تورنمنت آماده شد.'
                  )
                }
                className="w-full py-2.5 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg cursor-pointer"
              >
                اتصال حساب دیسکورد
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: Orders & Tickets */}
        {activeTab === 'history' && (
          <div className="pt-gutter-xl flex flex-col gap-gutter-lg">
            <div className="rounded-xl lc-glass overflow-hidden">
              <div className="p-gutter-lg border-b border-outline-variant/60 flex items-center justify-between">
                <h2 className="font-display text-title-lg text-on-surface">آخرین سفارش‌های فروشگاه</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('store')}
                  className="font-title text-label-lg text-subtle-cyan hover:underline cursor-pointer"
                >
                  بازدید از فروشگاه
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead className="bg-surface-secondary/70 font-title text-label-sm text-on-surface-variant">
                    <tr>
                      <th className="py-3.5 px-5">شماره سفارش</th>
                      <th className="py-3.5 px-5">آیتم</th>
                      <th className="py-3.5 px-5">تاریخ</th>
                      <th className="py-3.5 px-5">مبلغ</th>
                      <th className="py-3.5 px-5">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/40 text-body-md">
                    {INITIAL_ORDERS.map((order) => (
                      <tr key={order.id}>
                        <td className="py-3.5 px-5 font-mono-telemetry text-subtle-cyan">{order.id}</td>
                        <td className="py-3.5 px-5 text-on-surface">{order.item}</td>
                        <td className="py-3.5 px-5 text-on-surface-variant">{order.date}</td>
                        <td className="py-3.5 px-5 font-mono-telemetry text-on-surface">{order.amount}</td>
                        <td className="py-3.5 px-5">
                          <span className="px-2.5 py-0.5 rounded-full bg-success/20 text-success font-title text-label-sm">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl lc-glass p-gutter-lg flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-title-lg text-on-surface">
                  تیکت‌های فعال شما ({tickets.length})
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  تیکت‌های فعال شما در بخش پشتیبانی تیکتی معین کلاینت قابل مشاهده است.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="px-5 py-2.5 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                ورود به مرکز پشتیبانی
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
