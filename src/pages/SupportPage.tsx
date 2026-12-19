import { FormEvent, useState } from 'react';
import { TicketItem } from '../types';

interface SupportPageProps {
  tickets: TicketItem[];
  onSubmitTicket: (ticket: Omit<TicketItem, 'id' | 'status' | 'timeAgo'>) => TicketItem;
  onShowInfo: (tag: string, title: string, body: string) => void;
}

const CATEGORIES = [
  {
    value: 'گزارش باگ لانچر و کرش',
    title: 'گزارش باگ و کرش',
    desc: 'خطای جاوا، افت فریم ناگهانی یا بسته شدن بازی',
    icon: 'bug_report',
    iconBox: 'bg-electric-purple/20 border-electric-purple/50 text-on-primary-container',
  },
  {
    value: 'بازیابی کازمتیک و خرید',
    title: 'مشکلات فروشگاه',
    desc: 'عدم دریافت بال، شنل یا انتقال کازمتیک',
    icon: 'shopping_bag',
    iconBox: 'bg-electric-blue/20 border-electric-blue/50 text-subtle-cyan',
  },
  {
    value: 'مشکل اتصال و سرورها',
    title: 'اتصال و سرورها',
    desc: 'پینگ بالا، خطای لاگین مایکروسافت یا دیسکانکت',
    icon: 'wifi_tethering_error',
    iconBox: 'bg-subtle-cyan/20 border-subtle-cyan/50 text-subtle-cyan',
  },
  {
    value: 'تورنمنت و درخواست رفع بن',
    title: 'تورنمنت و رفع بن',
    desc: 'اعتراض به نتیجه مسابقه یا بررسی حساب',
    icon: 'gavel',
    iconBox: 'bg-electric-purple/20 border-electric-purple/50 text-on-primary-container',
  },
];

export function SupportPage({ tickets, onSubmitTicket, onShowInfo }: SupportPageProps) {
  const [category, setCategory] = useState(CATEGORIES[0].value);
  const [priority, setPriority] = useState('عادی');
  const [ign, setIgn] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [logCode, setLogCode] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const created = onSubmitTicket({
      category,
      priority,
      ign: ign.trim() || 'Guest',
      contact: contact.trim() || '@RubikaID',
      subject: subject.trim() || 'درخواست پشتیبانی',
    });

    setIgn('');
    setContact('');
    setSubject('');
    setDescription('');
    setLogCode('');

    onShowInfo(
      'تیکت ثبت شد',
      `شماره پیگیری: ${created.id}`,
      'تیکت شما با موفقیت ثبت گردید و در لیست پیگیری قرار گرفت. پاسخ کارشناسان به زودی ارسال می‌شود.'
    );
  };

  const statusBadge = (status: TicketItem['status']) => {
    if (status === 'پاسخ داده‌شده') {
      return 'bg-success/20 border border-success/40 text-success';
    }
    if (status === 'جدید') {
      return 'bg-electric-purple text-on-electric-purple';
    }
    return 'bg-electric-purple/20 border border-electric-purple/40 text-on-primary-container';
  };

  return (
    <main id="support-top" className="flex-1 pt-24 pb-20">
      <section className="relative overflow-hidden py-10 lg:py-14">
        <div className="absolute inset-0 lc-hero-aura pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">مرکز پشتیبانی و گزارش باگ • ۲۴/۷</span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                پشتیبانی تیکتی و گزارش باگ
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                خطای لانچر، باگ مادها، بازیابی کازمتیک یا مشکل اتصال دارید؟ تیکت خود را ثبت کنید تا تیم فنی معین کلاینت در سریع‌ترین زمان پیگیری کند.
              </p>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg lc-glass border border-subtle-cyan/40 self-start lg:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-title text-label-sm text-on-surface">پاسخ‌گویی آنلاین</span>
                <span className="font-mono-telemetry text-label-sm text-subtle-cyan">AVG RESPONSE: 12 MIN</span>
              </div>
            </div>
          </div>

          {/* 4 Quick Categories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md mb-12">
            {CATEGORIES.map((cat) => {
              const active = category === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={`text-right rounded-xl lc-glass lc-card-hover p-gutter-lg flex flex-col gap-2 cursor-pointer ${
                    active ? 'border-electric-purple/70' : ''
                  }`}
                >
                  <span className={`w-10 h-10 rounded-md border flex items-center justify-center ${cat.iconBox}`}>
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {cat.icon}
                    </span>
                  </span>
                  <h2 className="font-display text-title-lg text-on-surface">{cat.title}</h2>
                  <p className="font-body text-label-sm text-on-surface-variant">{cat.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Ticket Form + Live Tracker */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 rounded-xl lc-glass border border-electric-purple/40 p-gutter-xl">
              <div className="flex items-center justify-between border-b border-outline-variant/60 pb-4 mb-6">
                <div>
                  <span className="font-title text-label-sm text-subtle-cyan">ارسال درخواست جدید</span>
                  <h2 className="font-display text-headline-md text-on-surface mt-0.5">فرم ثبت تیکت پشتیبانی</h2>
                </div>
                <span className="material-symbols-outlined text-2xl text-subtle-cyan" aria-hidden="true">
                  confirmation_number
                </span>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label htmlFor="ticket-category" className="block font-title text-label-sm text-on-surface-variant mb-1.5">
                      دسته‌بندی موضوع
                    </label>
                    <select
                      id="ticket-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-title text-body-md focus:border-electric-purple focus:outline-none"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.value}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ticket-priority" className="block font-title text-label-sm text-on-surface-variant mb-1.5">
                      اولویت بررسی
                    </label>
                    <select
                      id="ticket-priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-title text-body-md focus:border-electric-purple focus:outline-none"
                    >
                      <option value="عادی">عادی (تا ۱۲ ساعت)</option>
                      <option value="فوری">فوری (کرش یا مشکل خرید)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label htmlFor="ticket-ign" className="block font-title text-label-sm text-on-surface-variant mb-1.5">
                      نام کاربری ماینکرفت (IGN)
                    </label>
                    <input
                      id="ticket-ign"
                      type="text"
                      required
                      value={ign}
                      onChange={(e) => setIgn(e.target.value)}
                      placeholder="Arya_Craft"
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-mono-telemetry text-body-md focus:border-electric-purple focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ticket-contact" className="block font-title text-label-sm text-on-surface-variant mb-1.5">
                      آیدی روبیکا یا ایمیل
                    </label>
                    <input
                      id="ticket-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="@RubikaID"
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-mono-telemetry text-body-md focus:border-electric-purple focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ticket-subject" className="block font-title text-label-sm text-on-surface-variant mb-1.5">
                    عنوان مشکل یا باگ
                  </label>
                  <input
                    id="ticket-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="مثلاً: بسته شدن ناگهانی نسخه 1.21.4 هنگام فعال کردن شیدر"
                    className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-body text-body-md focus:border-electric-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="ticket-desc" className="block font-title text-label-sm text-on-surface-variant mb-1.5">
                    توضیحات کامل و مراحل رخ دادن باگ
                  </label>
                  <textarea
                    id="ticket-desc"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="لطفاً توضیح دهید دقیقاً چه اتفاقی می‌افتد و از چه سیستم‌عامل و نسخه‌ای استفاده می‌کنید..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-body text-body-md focus:border-electric-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="ticket-log" className="block font-title text-label-sm text-on-surface-variant mb-1.5">
                    کد خطا یا لاگ لانچر (اختیاری)
                  </label>
                  <input
                    id="ticket-log"
                    type="text"
                    value={logCode}
                    onChange={(e) => setLogCode(e.target.value)}
                    placeholder="ERR_JAVA_HEAP_214 / Crash ID"
                    className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-mono-telemetry text-label-sm focus:border-subtle-cyan focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow flex items-center justify-center gap-2 mt-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    send
                  </span>
                  <span>ثبت و ارسال تیکت</span>
                </button>
              </form>
            </div>

            <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
                  <h2 className="font-display text-headline-md text-on-surface">پیگیری تیکت‌های اخیر</h2>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">LIVE TRACKER</span>
                </div>

                <div className="flex flex-col gap-3">
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      className={`p-4 rounded-lg border flex flex-col gap-2 ${
                        t.status === 'جدید'
                          ? 'bg-electric-purple/15 border-electric-purple/50'
                          : 'bg-surface-secondary/85 border-outline-variant/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-telemetry text-label-sm text-subtle-cyan">{t.id}</span>
                        <span className={`px-2.5 py-0.5 rounded-full font-title text-label-sm ${statusBadge(t.status)}`}>
                          {t.status}
                        </span>
                      </div>
                      <div className="font-title text-title-md text-on-surface">{t.subject}</div>
                      <div className="font-body text-label-sm text-on-surface-variant">
                        دسته‌بندی: {t.category} • {t.timeAgo}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl lc-glass p-gutter-xl flex flex-col gap-3">
                <h2 className="font-display text-title-lg text-on-surface">سوالات متداول سریع</h2>
                <details className="rounded-lg bg-surface-secondary/80 border border-outline-variant/60 p-3.5 group">
                  <summary className="font-title text-label-lg text-on-surface cursor-pointer">
                    خطای Java Heap Space را چطور رفع کنم؟
                  </summary>
                  <p className="font-body text-body-md text-on-surface-variant mt-2">
                    از بخش Settings لانچر، مقدار رم اختصاصی (RAM) را بین ۴ تا ۶ گیگابایت تنظیم کنید.
                  </p>
                </details>
                <details className="rounded-lg bg-surface-secondary/80 border border-outline-variant/60 p-3.5 group">
                  <summary className="font-title text-label-lg text-on-surface cursor-pointer">
                    کازمتیک خریداری‌شده در بازی دیده نمی‌شود
                  </summary>
                  <p className="font-body text-body-md text-on-surface-variant mt-2">
                    یک بار از منوی لانچر دکمه Refresh Cosmetics را بزنید و مطمئن شوید با همان اکانت وارد شده‌اید.
                  </p>
                </details>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
