import { FormEvent, useState } from 'react';
import { SafeImage } from '../components/Icons';
import { STITCH_IMAGES } from '../data/assets';
import { TOURNAMENT_BRACKETS } from '../data/content';

interface TournamentsPageProps {
  onShowInfo: (tag: string, title: string, body: string) => void;
}

type TourneyMode = keyof typeof TOURNAMENT_BRACKETS;

function BracketMatchCard({
  t1,
  s1,
  t2,
  s2,
  win,
  status,
}: {
  t1: string;
  s1: number;
  t2: string;
  s2: number;
  win?: number;
  status?: string;
}) {
  const isFinal = Boolean(status);
  return (
    <div
      className={`rounded-lg border p-3 flex flex-col gap-2 ${
        isFinal ? 'border-electric-purple/70 bg-electric-purple/15' : 'border-outline-variant/60 bg-surface-secondary/80'
      }`}
    >
      {status && <div className="font-title text-label-sm text-subtle-cyan">{status}</div>}
      <div className="flex items-center justify-between">
        <span className={`font-mono-telemetry text-body-md ${win === 1 ? 'text-subtle-cyan font-bold' : 'text-on-surface'}`}>
          {t1}
        </span>
        <span className="font-mono-telemetry text-label-lg px-2 py-0.5 rounded bg-surface-main text-on-surface">
          {s1}
        </span>
      </div>
      <div className="h-px bg-outline-variant/40" />
      <div className="flex items-center justify-between">
        <span className={`font-mono-telemetry text-body-md ${win === 2 ? 'text-subtle-cyan font-bold' : 'text-on-surface'}`}>
          {t2}
        </span>
        <span className="font-mono-telemetry text-label-lg px-2 py-0.5 rounded bg-surface-main text-on-surface">
          {s2}
        </span>
      </div>
    </div>
  );
}

export function TournamentsPage({ onShowInfo }: TournamentsPageProps) {
  const [mode, setMode] = useState<TourneyMode>('bedwars');
  const [regOpen, setRegOpen] = useState(false);
  const [teamsCount, setTeamsCount] = useState(52);
  const [teamName, setTeamName] = useState('');
  const [captain, setCaptain] = useState('');
  const [regMode, setRegMode] = useState('Bedwars 4v4');

  const bracket = TOURNAMENT_BRACKETS[mode];

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    const name = teamName.trim() || 'Team';
    setTeamsCount((prev) => Math.min(64, prev + 1));
    setRegOpen(false);
    setTeamName('');
    setCaptain('');
    onShowInfo(
      'ثبت‌نام موفق',
      `تیم ${name} ثبت شد`,
      `درخواست حضور تیم شما در حالت ${regMode} با کاپیتانی ${captain || 'شما'} ثبت گردید. هماهنگی بازی‌ها از طریق چنل روبیکا انجام می‌شود.`
    );
  };

  return (
    <main id="tournaments-top" className="flex-1 pt-24 pb-20">
      {/* 1. Cinematic Esports Arena Hero */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="relative rounded-2xl overflow-hidden border border-electric-purple/50 lc-arena-glow min-h-[420px] flex items-end">
            <SafeImage
              src={STITCH_IMAGES.tournamentArenaHero}
              alt="آرنای مسابقات نئونی معین کلاینت در آسمان شب ماینکرفت"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-main via-surface-main/90 to-surface-main/60" />

            <div className="relative z-10 w-full p-gutter-xl lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-purple text-on-electric-purple font-title text-label-sm">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
                    ثبت‌نام باز است • فصل زمستان ۱۴۰۵
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface-main/85 border border-subtle-cyan/50 text-subtle-cyan font-mono-telemetry text-label-sm">
                    64 TEAMS • DOUBLE ELIMINATION
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                  جام نئونی معین کلاینت
                </h1>

                <p className="font-body text-body-lg text-on-surface max-w-2xl text-pretty">
                  بزرگ‌ترین تورنمنت Bedwars، Skywars و Duels با آنتی‌چیت اختصاصی معین، سرورهای کم‌پینگ و پخش زنده فینال در چنل روبیکا.
                </p>

                <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                  <button
                    type="button"
                    onClick={() => setRegOpen(true)}
                    className="px-7 py-3.5 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      swords
                    </span>
                    <span>ثبت‌نام تیم جدید</span>
                  </button>
                  <a
                    href="#live-bracket"
                    className="px-6 py-3.5 rounded-md lc-glass border border-subtle-cyan/50 hover:border-subtle-cyan text-on-surface font-title text-label-lg inline-flex items-center gap-2 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg text-subtle-cyan" aria-hidden="true">
                      account_tree
                    </span>
                    <span>مشاهده براکت زنده</span>
                  </a>
                </div>
              </div>

              {/* Prize Pool Box */}
              <div className="lg:col-span-4 rounded-xl lc-glass border border-subtle-cyan/40 p-gutter-lg flex flex-col gap-2">
                <span className="font-title text-label-sm text-subtle-cyan uppercase">مجموع جوایز نقدی و کازمتیک</span>
                <div className="font-display text-headline-lg text-on-surface">۵۰,۰۰۰,۰۰۰ تومان</div>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/60 font-body text-label-sm text-on-surface-variant">
                  <span>تیم‌های ثبت‌نام‌شده:</span>
                  <span className="font-mono-telemetry text-subtle-cyan font-bold">{teamsCount} / 64</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Bracket */}
      <section id="live-bracket" className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-title text-label-sm text-subtle-cyan uppercase">جدول حذفی زنده</span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                براکت مسابقات و نتایج لحظه‌ای
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'bedwars', label: 'Bedwars 4v4' },
                  { id: 'skywars', label: 'Skywars Solo' },
                  { id: 'duels', label: 'Duels 2v2' },
                ] as { id: TourneyMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`px-4 py-2.5 rounded-md font-title text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                    mode === tab.id
                      ? 'bg-electric-purple text-on-electric-purple'
                      : 'bg-surface-secondary text-on-surface-variant hover:text-on-surface border border-outline-variant'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl lc-glass p-gutter-xl border border-outline-variant/70">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl items-center">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/50">
                  <span className="font-title text-label-lg text-on-primary-container">یک‌چهارم نهایی</span>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">BO3</span>
                </div>
                <div className="flex flex-col gap-3">
                  {bracket.qf.map((m, idx) => (
                    <BracketMatchCard key={idx} t1={m.t1} s1={m.s1} t2={m.t2} s2={m.s2} win={m.win} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/50">
                  <span className="font-title text-label-lg text-on-primary-container">نیمه‌نهایی</span>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">BO3</span>
                </div>
                <div className="flex flex-col gap-6">
                  {bracket.sf.map((m, idx) => (
                    <BracketMatchCard key={idx} t1={m.t1} s1={m.s1} t2={m.t2} s2={m.s2} win={m.win} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-2 border-b border-electric-purple/50">
                  <span className="font-title text-label-lg text-subtle-cyan">فینال بزرگ</span>
                  <span className="font-mono-telemetry text-label-sm text-on-primary-container">BO5 • LIVE</span>
                </div>
                <BracketMatchCard
                  t1={bracket.final.t1}
                  s1={bracket.final.s1}
                  t2={bracket.final.t2}
                  s2={bracket.final.s2}
                  status={bracket.final.status}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Prize Pool Breakdown */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-2 mb-gutter-xl">
            <span className="font-title text-label-sm text-subtle-cyan uppercase">پاداش قهرمانان</span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
              جوایز رتبه‌های برتر
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="rounded-xl lc-glass lc-card-hover border border-electric-purple/60 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-electric-purple text-on-electric-purple font-title text-label-sm">
                    مقام اول
                  </span>
                  <span className="material-symbols-outlined text-2xl text-subtle-cyan" aria-hidden="true">
                    emoji_events
                  </span>
                </div>
                <h3 className="font-display text-headline-md text-on-surface">۳۰,۰۰۰,۰۰۰ تومان</h3>
                <p className="font-body text-body-md text-on-surface-variant mt-2">
                  به همراه باندل کیهانی سحابی برای تمام اعضای تیم و نشان قهرمانی دائمی در پروفایل.
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant/60 font-title text-label-sm text-subtle-cyan">
                + دعوت مستقیم به تورنمنت بهار
              </div>
            </article>

            <article className="rounded-xl lc-glass lc-card-hover border border-electric-blue/50 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-surface-secondary border border-electric-blue/50 text-on-primary-container font-title text-label-sm">
                    مقام دوم
                  </span>
                  <span className="material-symbols-outlined text-2xl text-on-primary-container" aria-hidden="true">
                    military_tech
                  </span>
                </div>
                <h3 className="font-display text-headline-md text-on-surface">۱۵,۰۰۰,۰۰۰ تومان</h3>
                <p className="font-body text-body-md text-on-surface-variant mt-2">
                  به همراه بال‌های اژدهای سایبری و ۱,۵۰۰ سکه فروشگاه معین برای هر بازیکن.
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant/60 font-title text-label-sm text-on-surface-variant">
                + رنک ویژه دیسکورد و روبیکا
              </div>
            </article>

            <article className="rounded-xl lc-glass lc-card-hover border border-subtle-cyan/40 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-surface-secondary border border-subtle-cyan/50 text-subtle-cyan font-title text-label-sm">
                    مقام سوم
                  </span>
                  <span className="material-symbols-outlined text-2xl text-subtle-cyan" aria-hidden="true">
                    star
                  </span>
                </div>
                <h3 className="font-display text-headline-md text-on-surface">۵,۰۰۰,۰۰۰ تومان</h3>
                <p className="font-body text-body-md text-on-surface-variant mt-2">
                  به همراه شنل کسوف کهکشانی و ایموت پرواز نوا برای اعضای تیم.
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant/60 font-title text-label-sm text-on-surface-variant">
                + دسترسی زودهنگام آپدیت‌ها
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Schedule & Rules */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-headline-md text-on-surface">برنامه بازی‌های پیش‌رو</h2>
              <span className="font-title text-label-sm text-subtle-cyan">پخش زنده در روبیکا</span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="p-4 rounded-lg bg-surface-secondary/85 border border-outline-variant/60 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded bg-electric-purple/20 border border-electric-purple/40 font-mono-telemetry text-label-sm text-on-primary-container">
                    20:30
                  </span>
                  <div>
                    <div className="font-title text-title-md text-on-surface">ObsidianKings vs NeonSquad</div>
                    <div className="font-body text-label-sm text-on-surface-variant">Bedwars 4v4 • مپ Lighthouse</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onShowInfo(
                      'پخش زنده',
                      'چنل رسمی روبیکا معین کلاینت',
                      'پخش زنده این مسابقه از ساعت ۲۰:۳۰ در چنل روبیکا با آیدی @MoeinClient_IR آغاز می‌شود.'
                    )
                  }
                  className="px-3.5 py-1.5 rounded bg-surface-glass border border-subtle-cyan/40 hover:border-subtle-cyan text-subtle-cyan font-title text-label-sm cursor-pointer"
                >
                  تماشای استریم
                </button>
              </div>

              <div className="p-4 rounded-lg bg-surface-secondary/85 border border-outline-variant/60 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded bg-electric-blue/20 border border-electric-blue/40 font-mono-telemetry text-label-sm text-subtle-cyan">
                    21:45
                  </span>
                  <div>
                    <div className="font-title text-title-md text-on-surface">VoidRunners vs CyberFoxes</div>
                    <div className="font-body text-label-sm text-on-surface-variant">Duels 2v2 • مپ Moein Arena</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onShowInfo(
                      'پخش زنده',
                      'چنل رسمی روبیکا معین کلاینت',
                      'پخش زنده این مسابقه از ساعت ۲۱:۴۵ در چنل روبیکا با آیدی @MoeinClient_IR آغاز می‌شود.'
                    )
                  }
                  className="px-3.5 py-1.5 rounded bg-surface-glass border border-subtle-cyan/40 hover:border-subtle-cyan text-subtle-cyan font-title text-label-sm cursor-pointer"
                >
                  تماشای استریم
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl lc-glass p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-display text-headline-md text-on-surface">قوانین مهم تورنمنت</h2>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 font-body text-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-subtle-cyan text-lg shrink-0 mt-0.5" aria-hidden="true">
                  verified
                </span>
                <span>استفاده از آخرین نسخه رسمی معین کلاینت در تمام مسابقات الزامی است.</span>
              </li>
              <li className="flex items-start gap-2.5 font-body text-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-subtle-cyan text-lg shrink-0 mt-0.5" aria-hidden="true">
                  gavel
                </span>
                <span>هرگونه اتوکلیکر، ماکرو یا ماد غیرمجاز باعث حذف فوری کل تیم می‌شود.</span>
              </li>
              <li className="flex items-start gap-2.5 font-body text-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-subtle-cyan text-lg shrink-0 mt-0.5" aria-hidden="true">
                  schedule
                </span>
                <span>کاپیتان تیم باید ۱۵ دقیقه پیش از شروع مسابقه در لابی هماهنگی حاضر باشد.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Registration Modal */}
      {regOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-surface-main/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRegOpen(false);
          }}
        >
          <div className="lc-modal-pop w-full max-w-lg rounded-xl lc-glass border border-electric-purple/50 p-gutter-xl flex flex-col gap-gutter-md shadow-2xl">
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <span className="font-title text-label-sm text-subtle-cyan uppercase">ثبت‌نام جام زمستان</span>
                <h3 id="register-modal-title" className="font-display text-headline-md text-on-surface mt-1">
                  ثبت‌نام تیم در تورنمنت
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRegOpen(false)}
                aria-label="بستن"
                className="w-9 h-9 rounded bg-surface-secondary border border-outline-variant flex items-center justify-center text-on-surface hover:border-electric-purple cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleRegister} className="flex flex-col gap-3">
              <div>
                <label htmlFor="reg-team-name" className="block font-title text-label-sm text-on-surface-variant mb-1">
                  نام تیم
                </label>
                <input
                  id="reg-team-name"
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="مثال: PhantomLegends"
                  className="w-full px-3.5 py-2.5 rounded bg-surface-secondary border border-outline-variant text-on-surface font-mono-telemetry text-body-md focus:border-electric-purple focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reg-captain" className="block font-title text-label-sm text-on-surface-variant mb-1">
                  نام کاربری ماینکرفت کاپیتان
                </label>
                <input
                  id="reg-captain"
                  type="text"
                  required
                  value={captain}
                  onChange={(e) => setCaptain(e.target.value)}
                  placeholder="Arya_Craft"
                  className="w-full px-3.5 py-2.5 rounded bg-surface-secondary border border-outline-variant text-on-surface font-mono-telemetry text-body-md focus:border-electric-purple focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reg-mode" className="block font-title text-label-sm text-on-surface-variant mb-1">
                  حالت مسابقه
                </label>
                <select
                  id="reg-mode"
                  value={regMode}
                  onChange={(e) => setRegMode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-surface-secondary border border-outline-variant text-on-surface font-title text-body-md focus:border-electric-purple focus:outline-none"
                >
                  <option value="Bedwars 4v4">Bedwars 4v4</option>
                  <option value="Skywars Solo">Skywars Solo</option>
                  <option value="Duels 2v2">Duels 2v2</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                ثبت نهایی تیم
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
