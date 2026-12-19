import { CosmeticItem, LockerItem, OrderItem, TicketItem } from '../types';
import { STITCH_IMAGES } from './assets';

export const NEWS_ARTICLES = [
  {
    id: 'update',
    category: 'آخرین آپدیت‌ها',
    badgeClass: 'bg-electric-purple/25 text-on-primary-container',
    date: '۲۲ آذر ۱۴۰۵',
    title: 'پشتیبانی از نسخه 1.21.4 و موتور Iris',
    summary: 'اجرای کامل ماینکرفت 1.21.4 از روز اول به همراه کش بهینه شیدرها و ۱۸٪ بارگذاری سریع‌تر.',
    fullBody:
      'معین کلاینت اکنون از ماینکرفت 1.21.4 به‌صورت کامل پشتیبانی می‌کند و شامل پایپلاین ارتقایافته شیدرها، ۱۸٪ بارگذاری سریع‌تر دنیا و مصرف بهینه‌تر رم است.',
    image: STITCH_IMAGES.newsUpdateBanner,
    alt: 'آپدیت ۱.۲۱.۴ معین کلاینت',
  },
  {
    id: 'features',
    category: 'ویژگی‌های جدید',
    badgeClass: 'bg-electric-blue/25 text-subtle-cyan',
    date: '۱۴ آذر ۱۴۰۵',
    title: 'استودیو نشانه‌گر ۲.۰ و پروفایل HUD',
    summary: 'نشانه‌گرهای اختصاصی خود را با یک کد به اشتراک بگذارید و چیدمان HUD را به سرورها متصل کنید.',
    fullBody:
      'نشانه‌گرهای دقیق پیکسلی بسازید، کد آن‌ها را با دوستان خود به اشتراک بگذارید و چیدمان HUD را متناسب با هر سرور به‌صورت خودکار تغییر دهید.',
    image: STITCH_IMAGES.newsFeaturesBanner,
    alt: 'ویژگی‌های جدید معین کلاینت',
  },
  {
    id: 'community',
    category: 'اخبار جامعه',
    badgeClass: 'bg-subtle-cyan/20 text-subtle-cyan',
    date: '۵ آذر ۱۴۰۵',
    title: 'جام زمستانی و کازمتیک‌های تولیدکنندگان',
    summary: 'در رقابت ۳۲ استریمر برتر شرکت کنید و شنل آسمانی نسخه محدود را دریافت نمایید.',
    fullBody:
      'این آخر هفته در جام زمستانی با حضور ۳۲ استریمر برتر همراه شوید. تمام شرکت‌کنندگان شنل آسمانی نسخه محدود را در فروشگاه معین دریافت می‌کنند.',
    image: STITCH_IMAGES.newsCommunityBanner,
    alt: 'اخبار جامعه و تورنمنت معین کلاینت',
  },
];

export const COSMETICS_CATALOG: CosmeticItem[] = [
  {
    id: 'cyber-wings',
    name: 'بال‌های اژدهای سایبری',
    searchKeywords: 'بال‌های اژدهای سایبری cyber dragon wings',
    category: 'wings',
    categoryLabel: 'بال‌ها',
    rarity: 'افسانه‌ای',
    rarityStyle: 'purple',
    badgeTag: 'ANIMATED',
    price: 12.5,
    shortDesc: 'بال‌های مکانیکی با نورپردازی نئون بنفش و فیروزه‌ای واکنش‌گرا.',
    fullDesc: 'بال‌های مکانیکی سه‌بعدی با افکت حرکت پویا هنگام پرش و دویدن در ماینکرفت.',
    image: STITCH_IMAGES.storeWingsCyber,
  },
  {
    id: 'eclipse-cloak',
    name: 'شنل کسوف کهکشانی',
    searchKeywords: 'شنل کسوف کهکشانی eclipse cloak',
    category: 'cloaks',
    categoryLabel: 'شنل‌ها',
    rarity: 'حماسی',
    rarityStyle: 'blue',
    badgeTag: '60 FPS',
    price: 9.99,
    shortDesc: 'شنل ابسیدیانی با بافت ستاره‌ای متحرک و فیزیک موج‌دار روان.',
    fullDesc: 'شنل اختصاصی با شیدر درونی سحابی که در تاریکی شب می‌درخشد.',
    image: STITCH_IMAGES.storeCloakEclipse,
  },
  {
    id: 'nova-emote',
    name: 'ایموت پرواز نوا',
    searchKeywords: 'ایموت پرواز نوا nova levitation emote',
    category: 'emotes',
    categoryLabel: 'ایموت‌ها',
    rarity: 'ویژه',
    rarityStyle: 'cyan',
    badgeTag: 'EMOTE',
    price: 7.5,
    shortDesc: 'شناور شدن در هوا به همراه حلقه‌های انرژی فیروزه‌ای و بنفش.',
    fullDesc: 'با فشردن کلید B در لابی و سرورها، کاراکتر شما با هاله انرژی به هوا بلند می‌شود.',
    image: STITCH_IMAGES.storeEmoteNova,
  },
  {
    id: 'cyber-visor',
    name: 'تاج و ویزور سایبری',
    searchKeywords: 'تاج و ویزور سایبری cyber visor crown',
    category: 'accessories',
    categoryLabel: 'اکسسوری و پت',
    rarity: 'کمیاب',
    rarityStyle: 'purple',
    price: 6.0,
    shortDesc: 'ویزور هولوگرافیک پیشرفته با قابلیت تغییر رنگ از منوی کلاینت.',
    fullDesc: 'سازگار با تمام اسکین‌های ماینکرفت همراه با اسلایدر تغییر رنگ نئون.',
    image: STITCH_IMAGES.storeHatCybervisor,
  },
  {
    id: 'void-fox',
    name: 'همراه روباه خلأ',
    searchKeywords: 'همراه روباه خلأ void fox pet',
    category: 'accessories',
    categoryLabel: 'اکسسوری و پت',
    rarity: 'افسانه‌ای',
    rarityStyle: 'purple',
    badgeTag: 'PET',
    price: 14.0,
    shortDesc: 'پت شناور هوشمند که در تمام مپ‌ها و لابی‌ها کنار شما حرکت می‌کند.',
    fullDesc: 'پت اختصاصی با انیمیشن چرخش و دنبال کردن نرم بدون تداخل در PvP.',
    image: STITCH_IMAGES.storePetVoidfox,
  },
  {
    id: 'celestial-wings',
    name: 'بال‌های آسمانی سلستیا',
    searchKeywords: 'بال‌های آسمانی سلستیا celestial wings',
    category: 'wings',
    categoryLabel: 'بال‌ها',
    rarity: 'حماسی',
    rarityStyle: 'blue',
    price: 11.0,
    shortDesc: 'پرهای بلورین درخشان با افکت دنباله‌دار هنگام سقوط و پرواز.',
    fullDesc: 'پرهای کریستالی با نورپردازی بنفش و آبی، محبوب‌ترین بال میان بازیکنان Bedwars.',
    image: STITCH_IMAGES.showcaseCosmetics,
  },
  {
    id: 'winter-cloak',
    name: 'شنل جام زمستانی',
    searchKeywords: 'شنل جام زمستانی winter cup cloak',
    category: 'cloaks',
    categoryLabel: 'شنل‌ها',
    rarity: 'نسخه محدود',
    rarityStyle: 'cyan',
    price: 8.5,
    shortDesc: 'شنل یادبود مسابقات زمستانی با طرح نئونی و افکت کریستال یخ.',
    fullDesc: 'شنل ویژه فصل زمستان که تنها در بازه تورنمنت رسمی در دسترس است.',
    image: STITCH_IMAGES.newsCommunityBanner,
  },
  {
    id: 'starter-bundle',
    name: 'پک استارتر حرفه‌ای',
    searchKeywords: 'پک استارتر حرفه‌ای معین starter bundle',
    category: 'bundles',
    categoryLabel: 'باندل‌ها',
    rarity: 'پرفروش',
    rarityStyle: 'purple',
    price: 14.99,
    shortDesc: 'ترکیب شنل کلاسیک، ایموت پیروزی و باندانا با تخفیف ویژه.',
    fullDesc: 'بهترین انتخاب برای شروع شخصی‌سازی اکانت ماینکرفت شما در معین کلاینت.',
    image: STITCH_IMAGES.storeBundleNebula,
  },
];

export const DOWNLOAD_OS_OPTIONS = [
  {
    id: 'windows',
    title: 'ویندوز',
    subtitle: 'Windows 10 و 11',
    arch: 'x64',
    icon: 'desktop_windows',
    label: 'ویندوز (Windows 10/11)',
    file: 'MoeinClient-v3.2.14-win64.exe',
    size: '142 MB',
  },
  {
    id: 'macos',
    title: 'مک‌اواس',
    subtitle: 'Apple Silicon و Intel',
    arch: 'M1–M4',
    icon: 'laptop_mac',
    label: 'مک‌اواس (macOS Universal)',
    file: 'MoeinClient-v3.2.14-universal.dmg',
    size: '158 MB',
  },
  {
    id: 'linux',
    title: 'لینوکس',
    subtitle: 'Ubuntu / Arch / SteamOS',
    arch: 'AppImage',
    icon: 'terminal',
    label: 'لینوکس (Linux AppImage)',
    file: 'MoeinClient-v3.2.14-x86_64.AppImage',
    size: '149 MB',
  },
];

export const DOWNLOAD_VERSIONS = [
  { version: '1.21.4', tag: 'جدیدترین', note: 'جدیدترین نسخه • پشتیبانی کامل شیدر Iris و Fabric', highlight: true },
  { version: '1.21.1', tag: 'پایدار', note: 'نسخه پایدار • مناسب سرورهای SMP و Realm' },
  { version: '1.20.4', tag: 'سرورهای مدرن', note: 'نسخه محبوب سرورهای سروایول و شیدرهای سنگین' },
  { version: '1.19.4', tag: 'بهینه', note: 'بهینه برای مادهای ساخت‌وساز و رندر سریع' },
  { version: '1.16.5', tag: 'اسپیدران', note: 'نسخه کلاسیک Nether Update با حداکثر فریم‌ریت' },
  { version: '1.12.2', tag: 'تورنمنت', note: 'مناسب تورنمنت‌ها و مپ‌های ماجراجویی قدیمی' },
  { version: '1.8.9', tag: 'محبوب PvP', note: 'بهترین نسخه برای Bedwars، Skywars و دوئل‌های PvP', highlight: true },
  { version: '1.7.10', tag: 'کلاسیک', note: 'نسخه نوستالژی PvP با حداقل تاخیر ورودی' },
];

export const DOWNLOAD_ENGINES = [
  { id: 'Moein + Fabric (Iris)', title: 'Moein + Fabric', subtitle: 'پیشنهادی • شیدر Iris' },
  { id: 'Moein + OptiFine', title: 'Moein + OptiFine', subtitle: 'سازگار با ریسورس‌پک‌ها' },
  { id: 'پک سبک PvP', title: 'پک سبک PvP', subtitle: 'حداکثر FPS بدون شیدر' },
];

export const TOURNAMENT_BRACKETS = {
  bedwars: {
    qf: [
      { t1: 'ObsidianKings', s1: 2, t2: 'SkyBreakers', s2: 0, win: 1 },
      { t1: 'NeonSquad', s1: 2, t2: 'VoidGuard', s2: 1, win: 1 },
      { t1: 'CyberFoxes', s1: 1, t2: 'MoeinKnights', s2: 2, win: 2 },
      { t1: 'ShadowPvP', s1: 2, t2: 'CrystalCore', s2: 0, win: 1 },
    ],
    sf: [
      { t1: 'ObsidianKings', s1: 2, t2: 'NeonSquad', s2: 1, win: 1 },
      { t1: 'MoeinKnights', s1: 2, t2: 'ShadowPvP', s2: 0, win: 1 },
    ],
    final: { t1: 'ObsidianKings', s1: 2, t2: 'MoeinKnights', s2: 1, status: 'در حال برگزاری' },
  },
  skywars: {
    qf: [
      { t1: 'Arya_Craft', s1: 3, t2: 'Sina_Bedwars', s2: 1, win: 1 },
      { t1: 'Parsa_PvP', s1: 3, t2: 'Kian_GG', s2: 2, win: 1 },
      { t1: 'Nika_MC', s1: 3, t2: 'Mahan_TNT', s2: 0, win: 1 },
      { t1: 'Tara_Sky', s1: 2, t2: 'Amir_Clutch', s2: 3, win: 2 },
    ],
    sf: [
      { t1: 'Arya_Craft', s1: 3, t2: 'Parsa_PvP', s2: 2, win: 1 },
      { t1: 'Nika_MC', s1: 3, t2: 'Amir_Clutch', s2: 1, win: 1 },
    ],
    final: { t1: 'Arya_Craft', s1: 1, t2: 'Nika_MC', s2: 1, status: 'راند ۳ • زنده' },
  },
  duels: {
    qf: [
      { t1: 'VoidRunners', s1: 2, t2: 'PixelDuels', s2: 0, win: 1 },
      { t1: 'CyberFoxes', s1: 2, t2: 'EnderRush', s2: 1, win: 1 },
      { t1: 'NovaStrike', s1: 0, t2: 'ApexCraft', s2: 2, win: 2 },
      { t1: 'BlazeUnit', s1: 2, t2: 'FrostByte', s2: 1, win: 1 },
    ],
    sf: [
      { t1: 'VoidRunners', s1: 2, t2: 'CyberFoxes', s2: 0, win: 1 },
      { t1: 'ApexCraft', s1: 1, t2: 'BlazeUnit', s2: 2, win: 2 },
    ],
    final: { t1: 'VoidRunners', s1: 0, t2: 'BlazeUnit', s2: 0, status: 'شروع امشب ۲۲:۰۰' },
  },
} as const;

export const LEADERBOARD_DATASETS = {
  week: {
    podium: ['94h 12m', '88h 40m', '81h 15m'],
    rows: [
      { rank: 4, delta: '+2', name: 'Sina_Bedwars', platform: 'روبیکا', streak: '7 روز', time: '76h 50m', reward: 'قرعه‌کشی VIP' },
      { rank: 5, delta: '+1', name: 'Kian_GG', platform: 'یوتیوب', streak: '6 روز', time: '72h 10m', reward: 'نشان طلایی' },
      { rank: 6, delta: '-2', name: 'Mahan_TNT', platform: 'روبیکا', streak: '7 روز', time: '68h 35m', reward: 'نشان نقره‌ای' },
      { rank: 7, delta: '+3', name: 'Tara_Sky', platform: 'توییچ', streak: '5 روز', time: '64h 22m', reward: 'نشان نقره‌ای' },
      { rank: 8, delta: '—', name: 'Amir_Clutch', platform: 'روبیکا', streak: '6 روز', time: '61h 08m', reward: 'قرعه‌کشی VIP' },
      { rank: 9, delta: '-1', name: 'Hasti_Pixel', platform: 'یوتیوب', streak: '4 روز', time: '58h 44m', reward: 'قرعه‌کشی VIP' },
      { rank: 10, delta: '+4', name: 'Dorsa_LP', platform: 'روبیکا', streak: '5 روز', time: '55h 19m', reward: 'قرعه‌کشی VIP' },
    ],
  },
  month: {
    podium: ['412h 45m', '386h 18m', '354h 05m'],
    rows: [
      { rank: 4, delta: '+1', name: 'Sina_Bedwars', platform: 'روبیکا', streak: '28 روز', time: '328h 40m', reward: 'شنل زمستانی' },
      { rank: 5, delta: '+3', name: 'Kian_GG', platform: 'یوتیوب', streak: '24 روز', time: '311h 15m', reward: 'تاج سایبری' },
      { rank: 6, delta: '-2', name: 'Mahan_TNT', platform: 'روبیکا', streak: '26 روز', time: '295h 50m', reward: 'ایموت نوا' },
      { rank: 7, delta: '—', name: 'Tara_Sky', platform: 'توییچ', streak: '21 روز', time: '284h 12m', reward: 'قرعه‌کشی VIP' },
      { rank: 8, delta: '+2', name: 'Amir_Clutch', platform: 'روبیکا', streak: '19 روز', time: '271h 30m', reward: 'قرعه‌کشی VIP' },
      { rank: 9, delta: '-1', name: 'Hasti_Pixel', platform: 'یوتیوب', streak: '18 روز', time: '259h 05m', reward: 'قرعه‌کشی VIP' },
      { rank: 10, delta: '+5', name: 'Dorsa_LP', platform: 'روبیکا', streak: '22 روز', time: '246h 48m', reward: 'قرعه‌کشی VIP' },
      { rank: 11, delta: '-2', name: 'Erfan_Combo', platform: 'توییچ', streak: '16 روز', time: '231h 10m', reward: 'نشان برنزی' },
      { rank: 12, delta: '+1', name: 'Yasin_Moein', platform: 'روبیکا', streak: '15 روز', time: '218h 55m', reward: 'نشان برنزی' },
    ],
  },
  all: {
    podium: ['2,840h 10m', '2,615h 42m', '2,490h 00m'],
    rows: [
      { rank: 4, delta: '—', name: 'Sina_Bedwars', platform: 'روبیکا', streak: '142 روز', time: '2,210h 30m', reward: 'اسطوره دائمی' },
      { rank: 5, delta: '+1', name: 'Kian_GG', platform: 'یوتیوب', streak: '118 روز', time: '2,045h 12m', reward: 'اسطوره دائمی' },
      { rank: 6, delta: '-1', name: 'Mahan_TNT', platform: 'روبیکا', streak: '105 روز', time: '1,980h 45m', reward: 'حامی الماسی' },
      { rank: 7, delta: '+2', name: 'Tara_Sky', platform: 'توییچ', streak: '96 روز', time: '1,840h 18m', reward: 'حامی الماسی' },
      { rank: 8, delta: '—', name: 'Amir_Clutch', platform: 'روبیکا', streak: '89 روز', time: '1,712h 04m', reward: 'حامی طلایی' },
      { rank: 9, delta: '+1', name: 'Hasti_Pixel', platform: 'یوتیوب', streak: '84 روز', time: '1,650h 50m', reward: 'حامی طلایی' },
      { rank: 10, delta: '-1', name: 'Dorsa_LP', platform: 'روبیکا', streak: '77 روز', time: '1,590h 22m', reward: 'حامی طلایی' },
    ],
  },
} as const;

export const INITIAL_TICKETS: TicketItem[] = [
  {
    id: '#LC-8410',
    subject: 'افت فریم در مپ‌های شلوغ Bedwars 1.8.9',
    category: 'گزارش باگ لانچر',
    priority: 'عادی',
    ign: 'Arya_Craft',
    contact: '@Arya_MC',
    status: 'در حال بررسی',
    timeAgo: '۲ ساعت پیش',
  },
  {
    id: '#LC-8355',
    subject: 'انتقال بال‌های سایبری به اکانت جدید',
    category: 'مشکلات فروشگاه',
    priority: 'فوری',
    ign: 'Arya_Craft',
    contact: '@Arya_MC',
    status: 'پاسخ داده‌شده',
    timeAgo: 'دیروز',
  },
];

export const INITIAL_LOCKER_ITEMS: LockerItem[] = [
  { id: 'cyber-wings', name: 'بال‌های اژدهای سایبری', meta: 'بال‌ها • افسانه‌ای', image: STITCH_IMAGES.storeWingsCyber, equipped: true },
  { id: 'eclipse-cloak', name: 'شنل کسوف بنفش', meta: 'شنل‌ها • حماسی', image: STITCH_IMAGES.storeCloakEclipse, equipped: true },
  { id: 'void-fox', name: 'روباه نئونی خلأ', meta: 'همراهان • افسانه‌ای', image: STITCH_IMAGES.storePetVoidfox, equipped: true },
  { id: 'cyber-visor', name: 'ویزور سایبری نئون', meta: 'کلاه و عینک • نادر', image: STITCH_IMAGES.storeHatCybervisor, equipped: false },
  { id: 'nova-emote', name: 'ایموت انفجار نوا', meta: 'ایموت‌ها • حماسی', image: STITCH_IMAGES.storeEmoteNova, equipped: false },
  { id: 'nebula-bundle', name: 'ست کامل نبولا', meta: 'باندل • نسخه محدود', image: STITCH_IMAGES.storeBundleNebula, equipped: false },
];

export const INITIAL_ORDERS: OrderItem[] = [
  { id: '#MC-2094', item: 'بال‌های اژدهای سایبری', date: '۲۸ آذر ۱۴۰۵', amount: '$12.50', status: 'فعال‌شده' },
  { id: '#MC-1988', item: 'شنل کسوف بنفش', date: '۱۴ آذر ۱۴۰۵', amount: '$8.99', status: 'فعال‌شده' },
];
