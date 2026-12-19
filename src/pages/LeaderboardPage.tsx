import { FormEvent, useState } from 'react';
import { SafeImage } from '../components/Icons';
import { STITCH_IMAGES } from '../data/assets';
import { LEADERBOARD_DATASETS } from '../data/content';

type Timeframe = keyof typeof LEADERBOARD_DATASETS;

export function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState<Timeframe>('month');
  const [platform, setPlatform] = useState('all');
  const [search, setSearch] = useState('');
  const [rankInput, setRankInput] = useState('');
  const [checkedUser, setCheckedUser] = useState({ name: 'کاربر مهمان', pos: '#47', hours: '86h 20m' });

  const dataset = LEADERBOARD_DATASETS[timeframe];
  const filteredRows = dataset.rows.filter((r) => {
    const matchPlat = platform === 'all' || r.platform === platform;
    const q = search.trim().toLowerCase();
    const matchQuery = !q || r.name.toLowerCase().includes(q);
    return matchPlat && matchQuery;
  });

  const handleCheckRank = (e: FormEvent) => {
    e.preventDefault();
    const name = rankInput.trim() || 'Arya_Craft';
    const hash = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const pos = `#${(hash % 85) + 4}`;
    const hrs = 220 - (hash % 120);
    const mins = hash % 60;
    setCheckedUser({
      name,
      pos,
      hours: `${hrs}h ${String(mins).padStart(2, '0')}m`,
    });
  };

  return (
    <main id="leaderboard-top" className="flex-1 pt-24 pb-20">
      {/* 1. Hero & Podium */}
      <section className="relative overflow-hidden py-10 lg:py-14">
        <div className="absolute inset-0 lc-hero-aura pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl mb-gutter-xl">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">رقابت تماشاگران برتر • فصل زمستان</span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                لیدربورد بیشترین واچ‌تایم
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                برترین همراهان استریم‌ها و ویدیوهای معین کلاینت در چنل روبیکا و یوتیوب؛ هر ماه به نفرات برتر کازمتیک‌های اختصاصی اهدا می‌شود.
              </p>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg lc-glass border border-subtle-cyan/40 self-start lg:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-title text-label-sm text-on-surface">به‌روزرسانی زنده</span>
                <span className="font-mono-telemetry text-label-sm text-subtle-cyan">SYNC: EVERY 5 MIN</span>
              </div>
            </div>
          </div>

          {/* 3 KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg mb-12">
            <div className="rounded-lg lc-glass p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div>
                <span className="font-title text-label-sm text-on-surface-variant">مجموع واچ‌تایم فصل</span>
                <div className="font-display text-headline-md text-on-surface font-mono-telemetry mt-1">148,920h</div>
              </div>
              <span className="w-12 h-12 rounded-md bg-electric-purple/20 border border-electric-purple/50 flex items-center justify-center text-on-primary-container">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  schedule
                </span>
              </span>
            </div>

            <div className="rounded-lg lc-glass p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div>
                <span className="font-title text-label-sm text-on-surface-variant">بینندگان رتبه‌بندی‌شده</span>
                <div className="font-display text-headline-md text-on-surface font-mono-telemetry mt-1">12,480</div>
              </div>
              <span className="w-12 h-12 rounded-md bg-electric-blue/20 border border-electric-blue/50 flex items-center justify-center text-subtle-cyan">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  groups
                </span>
              </span>
            </div>

            <div className="rounded-lg lc-glass p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div>
                <span className="font-title text-label-sm text-on-surface-variant">جایزه نفر اول ماه</span>
                <div className="font-display text-title-lg text-subtle-cyan mt-1">باندل کیهانی سحابی</div>
              </div>
              <span className="w-12 h-12 rounded-md bg-subtle-cyan/20 border border-subtle-cyan/50 flex items-center justify-center text-subtle-cyan">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  emoji_events
                </span>
              </span>
            </div>
          </div>

          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-end">
            {/* #2 */}
            <article className="order-2 lg:order-1 rounded-xl lc-glass lc-card-hover border border-electric-blue/40 p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <div className="flex items-center justify-between w-full">
                <span className="px-3 py-1 rounded-full bg-surface-secondary border border-electric-blue/50 text-subtle-cyan font-mono-telemetry text-label-sm">
                  #2
                </span>
                <span className="font-title text-label-sm text-on-primary-container">تماشاگر وفادار</span>
              </div>
              <div className="relative">
                <SafeImage
                  src={STITCH_IMAGES.avatarTop2}
                  alt="آواتار Parsa_PvP"
                  className="w-24 h-24 rounded-xl object-cover border-2 border-electric-blue"
                />
                <span className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-surface-main border border-electric-blue flex items-center justify-center text-subtle-cyan">
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    military_tech
                  </span>
                </span>
              </div>
              <div>
                <h2 className="font-display text-headline-md text-on-surface font-mono-telemetry">Parsa_PvP</h2>
                <span className="font-title text-label-sm text-on-surface-variant">چنل روبیکا و یوتیوب</span>
              </div>
              <div className="w-full pt-3 border-t border-outline-variant/60 flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">واچ‌تایم:</span>
                <span className="font-mono-telemetry text-title-md text-subtle-cyan">{dataset.podium[1]}</span>
              </div>
              <div className="w-full rounded-md bg-surface-secondary/80 px-3 py-2 flex items-center justify-between text-label-sm">
                <span className="text-on-surface-variant">جایزه فعلی:</span>
                <span className="text-on-surface font-title">بال‌های سایبری</span>
              </div>
            </article>

            {/* #1 */}
            <article className="order-1 lg:order-2 rounded-xl lc-glass lc-card-hover lc-rank1-glow border border-electric-purple/70 p-gutter-xl flex flex-col items-center text-center gap-gutter-md lg:-translate-y-4">
              <div className="flex items-center justify-between w-full">
                <span className="px-3.5 py-1 rounded-full bg-electric-purple text-on-electric-purple font-mono-telemetry text-label-sm font-bold">
                  #1
                </span>
                <span className="px-3 py-1 rounded-full bg-subtle-cyan/15 border border-subtle-cyan/40 text-subtle-cyan font-title text-label-sm">
                  اسطوره واچ‌تایم
                </span>
              </div>
              <div className="relative">
                <SafeImage
                  src={STITCH_IMAGES.avatarTop1}
                  alt="آواتار Arya_Craft"
                  className="w-28 h-28 rounded-xl object-cover border-2 border-electric-purple"
                />
                <span className="absolute -bottom-2 -left-2 w-9 h-9 rounded-full bg-electric-purple text-on-electric-purple flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    workspace_premium
                  </span>
                </span>
              </div>
              <div>
                <h2 className="font-display text-headline-lg text-on-surface font-mono-telemetry">Arya_Craft</h2>
                <span className="font-title text-label-sm text-subtle-cyan">عضو ویژه چنل روبیکا</span>
              </div>
              <div className="w-full pt-3 border-t border-outline-variant/60 flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">واچ‌تایم:</span>
                <span className="font-mono-telemetry text-headline-md text-on-surface">{dataset.podium[0]}</span>
              </div>
              <div className="w-full rounded-md bg-electric-purple/20 border border-electric-purple/40 px-3 py-2 flex items-center justify-between text-label-sm">
                <span className="text-on-primary-container">جایزه فعلی:</span>
                <span className="text-on-surface font-title">باندل کیهانی سحابی</span>
              </div>
            </article>

            {/* #3 */}
            <article className="order-3 rounded-xl lc-glass lc-card-hover border border-subtle-cyan/40 p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <div className="flex items-center justify-between w-full">
                <span className="px-3 py-1 rounded-full bg-surface-secondary border border-subtle-cyan/50 text-subtle-cyan font-mono-telemetry text-label-sm">
                  #3
                </span>
                <span className="font-title text-label-sm text-on-primary-container">حامی طلایی</span>
              </div>
              <div className="relative">
                <SafeImage
                  src={STITCH_IMAGES.avatarTop3}
                  alt="آواتار Nika_MC"
                  className="w-24 h-24 rounded-xl object-cover border-2 border-subtle-cyan"
                />
                <span className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-surface-main border border-subtle-cyan flex items-center justify-center text-subtle-cyan">
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    star
                  </span>
                </span>
              </div>
              <div>
                <h2 className="font-display text-headline-md text-on-surface font-mono-telemetry">Nika_MC</h2>
                <span className="font-title text-label-sm text-on-surface-variant">یوتیوب و روبیکا</span>
              </div>
              <div className="w-full pt-3 border-t border-outline-variant/60 flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">واچ‌تایم:</span>
                <span className="font-mono-telemetry text-title-md text-subtle-cyan">{dataset.podium[2]}</span>
              </div>
              <div className="w-full rounded-md bg-surface-secondary/80 px-3 py-2 flex items-center justify-between text-label-sm">
                <span className="text-on-surface-variant">جایزه فعلی:</span>
                <span className="text-on-surface font-title">شنل کسوف کهکشانی</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Rankings Table */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="rounded-xl lc-glass p-gutter-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md mb-gutter-lg">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'week', label: 'این هفته' },
                  { id: 'month', label: 'این ماه' },
                  { id: 'all', label: 'کل زمان' },
                ] as { id: Timeframe; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTimeframe(tab.id)}
                  className={`px-4 py-2 rounded-md font-title text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                    timeframe === tab.id
                      ? 'bg-electric-purple text-on-electric-purple'
                      : 'bg-surface-secondary text-on-surface-variant hover:text-on-surface border border-outline-variant'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                aria-label="فیلتر پلتفرم"
                className="px-4 py-2 rounded-md bg-surface-secondary border border-outline-variant text-on-surface font-title text-label-lg focus:border-electric-purple focus:outline-none"
              >
                <option value="all">همه پلتفرم‌ها</option>
                <option value="روبیکا">چنل روبیکا</option>
                <option value="یوتیوب">یوتیوب</option>
                <option value="توییچ">توییچ</option>
              </select>

              <div className="relative w-full sm:w-64">
                <span
                  className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="جستجوی نام کاربری..."
                  aria-label="جستجوی نام کاربری"
                  className="w-full pr-10 pl-4 py-2 rounded-md bg-surface-secondary border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:border-electric-purple focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl lc-glass overflow-hidden border border-outline-variant/70">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-surface-secondary/90 border-b border-outline-variant text-on-surface-variant font-title text-label-sm">
                    <th className="py-4 px-5">رتبه</th>
                    <th className="py-4 px-5">کاربر</th>
                    <th className="py-4 px-5">پلتفرم فعال</th>
                    <th className="py-4 px-5">استریک روزانه</th>
                    <th className="py-4 px-5">مجموع واچ‌تایم</th>
                    <th className="py-4 px-5">وضعیت جایزه</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40">
                  {filteredRows.map((r) => {
                    const deltaColor = r.delta.startsWith('+')
                      ? 'text-success'
                      : r.delta.startsWith('-')
                        ? 'text-error'
                        : 'text-on-surface-variant';
                    return (
                      <tr key={r.rank} className="hover:bg-surface-elevated/60 transition-colors">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono-telemetry text-title-md text-on-surface">#{r.rank}</span>
                            <span className={`font-mono-telemetry text-label-sm ${deltaColor}`}>{r.delta}</span>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-md bg-electric-purple/20 border border-electric-purple/40 flex items-center justify-center font-mono-telemetry text-label-lg text-on-primary-container">
                              {r.name.charAt(0)}
                            </span>
                            <span className="font-mono-telemetry text-title-md text-on-surface">{r.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className="px-2.5 py-1 rounded bg-surface-secondary border border-outline-variant font-title text-label-sm text-subtle-cyan">
                            {r.platform}
                          </span>
                        </td>
                        <td className="py-4 px-5 font-body text-body-md text-on-surface-variant">{r.streak}</td>
                        <td className="py-4 px-5 font-mono-telemetry text-title-md text-on-surface">{r.time}</td>
                        <td className="py-4 px-5">
                          <span className="px-2.5 py-1 rounded-full bg-electric-purple/15 border border-electric-purple/40 font-title text-label-sm text-on-primary-container">
                            {r.reward}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {filteredRows.length === 0 && (
              <div className="py-12 text-center">
                <span className="material-symbols-outlined text-3xl text-subtle-cyan mb-2" aria-hidden="true">
                  person_search
                </span>
                <p className="font-title text-title-lg text-on-surface">کاربری با این مشخصات یافت نشد</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Check Your Rank */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="rounded-xl lc-glass border border-electric-purple/40 p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-2">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">پیگیری امتیاز شخصی</span>
              <h2 className="font-display text-headline-md text-on-surface">رتبه و واچ‌تایم خود را بررسی کنید</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                نام کاربری ماینکرفت یا آیدی روبیکای خود را وارد کنید تا جایگاه فعلی و فاصله تا جایزه بعدی را ببینید.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <form onSubmit={handleCheckRank} className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm">
                <input
                  type="text"
                  value={rankInput}
                  onChange={(e) => setRankInput(e.target.value)}
                  placeholder="نام کاربری شما (مثلاً Reza_MC)"
                  aria-label="نام کاربری برای بررسی رتبه"
                  className="w-full px-4 py-3 rounded-md bg-surface-main/90 border border-outline-variant text-on-surface font-mono-telemetry text-body-md focus:border-subtle-cyan focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow whitespace-nowrap cursor-pointer"
                >
                  مشاهده رتبه
                </button>
              </form>

              <div className="rounded-lg bg-surface-secondary/80 border border-outline-variant/60 p-4 flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded bg-electric-purple/20 border border-electric-purple/40 font-mono-telemetry text-label-lg text-on-primary-container">
                    {checkedUser.pos}
                  </span>
                  <div>
                    <div className="font-title text-title-md text-on-surface">{checkedUser.name}</div>
                    <div className="font-body text-label-sm text-on-surface-variant">۱۴ ساعت مانده تا سطح طلایی</div>
                  </div>
                </div>
                <div className="font-mono-telemetry text-title-md text-subtle-cyan">{checkedUser.hours}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
