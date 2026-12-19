import { FormEvent, useState } from 'react';
import { SafeImage } from '../components/Icons';
import { STITCH_IMAGES } from '../data/assets';
import { COSMETICS_CATALOG } from '../data/content';
import { CartItem, CosmeticItem } from '../types';

interface StorePageProps {
  cart: CartItem[];
  onAddToCart: (item: Omit<CartItem, 'qty'>) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onShowInfo: (tag: string, title: string, body: string) => void;
}

const CATEGORIES: { id: 'all' | CosmeticItem['category']; label: string }[] = [
  { id: 'all', label: 'همه موارد' },
  { id: 'wings', label: 'بال‌ها' },
  { id: 'cloaks', label: 'شنل‌ها' },
  { id: 'emotes', label: 'ایموت‌ها' },
  { id: 'accessories', label: 'اکسسوری و پت' },
  { id: 'bundles', label: 'باندل‌ها' },
];

export function StorePage({
  cart,
  onAddToCart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onShowInfo,
}: StorePageProps) {
  const [activeCat, setActiveCat] = useState<'all' | CosmeticItem['category']>('all');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<CosmeticItem | null>(null);
  const [creatorInput, setCreatorInput] = useState('');
  const [appliedCreator, setAppliedCreator] = useState<string | null>(null);

  const filteredItems = COSMETICS_CATALOG.filter((item) => {
    const matchCat = activeCat === 'all' || item.category === activeCat;
    const q = search.trim().toLowerCase();
    const matchQuery = !q || item.searchKeywords.toLowerCase().includes(q) || item.name.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = appliedCreator ? subtotal * 0.05 : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyCreator = (e: FormEvent) => {
    e.preventDefault();
    const code = creatorInput.trim().toUpperCase() || 'LUNARPRO';
    setAppliedCreator(code);
    onShowInfo(
      'کد کریتور فعال شد',
      `تخفیف ۵٪ کد ${code}`,
      `کد حمایت از تولیدکننده محتوا (${code}) با موفقیت اعمال شد و ۵٪ تخفیف در سبد خرید شما لحاظ می‌گردد.`
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const finalAmount = total.toFixed(2);
    onClearCart();
    setCartOpen(false);
    onShowInfo(
      'سفارش با موفقیت ثبت شد',
      `مبلغ نهایی: $${finalAmount}`,
      'کازمتیک‌های خریداری‌شده به‌صورت آنی به کمد کاربری شما اضافه شدند. برای فعال‌سازی در بازی از پنل کاربری اقدام کنید.'
    );
  };

  const rarityBadgeClass = (style: CosmeticItem['rarityStyle']) => {
    if (style === 'blue') return 'border-electric-blue/50 text-on-primary-container';
    if (style === 'cyan') return 'border-subtle-cyan/50 text-subtle-cyan';
    return 'border-electric-purple/50 text-on-primary-container';
  };

  return (
    <main id="store-top" className="flex-1 pt-24 pb-20">
      {/* 1. Store Hero & Featured Bundle */}
      <section className="relative overflow-hidden py-10 lg:py-16">
        <div className="absolute inset-0 lc-hero-aura pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-2">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">فروشگاه رسمی کازمتیک</span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                فروشگاه و کازمتیک‌های معین
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
                استایل خود را در تمام سرورهای ماینکرفت با بال‌های نئونی، شنل‌های متحرک، ایموت‌ها و پت‌های اختصاصی متمایز کنید.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-3 px-5 py-3 rounded-lg lc-glass border border-electric-purple/50 hover:border-subtle-cyan text-on-surface transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-subtle-cyan" aria-hidden="true">
                shopping_bag
              </span>
              <span className="font-title text-label-lg">سبد خرید</span>
              <span className="font-mono-telemetry text-label-sm px-2.5 py-0.5 rounded-full bg-electric-purple text-on-electric-purple">
                {cartCount}
              </span>
            </button>
          </div>

          {/* Featured Bundle Card */}
          <article className="rounded-xl lc-glass border border-electric-purple/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-2xl">
            <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-[380px] overflow-hidden">
              <SafeImage
                src={STITCH_IMAGES.storeBundleNebula}
                alt="پیش‌نمایش باندل کیهانی سحابی شامل بال و شنل نئونی"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-main/90 via-transparent to-transparent lg:bg-gradient-to-l lg:from-surface-main/80 lg:via-transparent" />
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-electric-purple text-on-electric-purple font-title text-label-sm">
                  پیشنهاد ویژه فصل
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-main/85 border border-subtle-cyan/50 text-subtle-cyan font-mono-telemetry text-label-sm">
                  30% OFF
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-gutter-xl flex flex-col justify-between gap-gutter-lg bg-surface-secondary/70">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-label-sm text-on-primary-container">باندل افسانه‌ای</span>
                  <span className="font-mono-telemetry text-label-sm text-subtle-cyan">۴ آیتم کامل</span>
                </div>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  باندل کیهانی سحابی (Nebula)
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  شامل بال‌های نئونی سحابی با افکت ذرات بنفش و فیروزه‌ای، شنل کهکشانی متحرک، ایموت پرواز فضایی و تاج سایبری.
                </p>

                <ul className="grid grid-cols-2 gap-2 pt-2">
                  {['بال‌های سحابی', 'شنل کهکشانی', 'ایموت لِویتیشن', 'افکت هاله پلاسما'].map((perk) => (
                    <li key={perk} className="flex items-center gap-2 font-body text-body-md text-on-surface">
                      <span className="material-symbols-outlined text-subtle-cyan text-base" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-gutter-md border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-headline-lg text-on-surface font-mono-telemetry">$19.99</span>
                  <span className="font-mono-telemetry text-body-md text-on-surface-variant line-through">$28.50</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart({
                      id: 'nebula-bundle',
                      name: 'باندل کیهانی سحابی',
                      category: 'باندل',
                      price: 19.99,
                      image: STITCH_IMAGES.storeBundleNebula,
                    });
                    setCartOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-electric-purple text-on-electric-purple font-title text-label-lg lc-btn-glow hover:bg-primary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    add_shopping_cart
                  </span>
                  <span>افزودن به سبد خرید</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 2. Filter Toolbar & Cosmetics Grid */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md p-gutter-md rounded-xl lc-glass mb-gutter-xl">
            <div role="tablist" aria-label="دسته‌بندی کازمتیک‌ها" className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCat(cat.id)}
                    className={`px-4 py-2 rounded-md font-title text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-electric-purple text-on-electric-purple'
                        : 'bg-surface-secondary text-on-surface-variant hover:text-on-surface border border-outline-variant'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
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
                placeholder="جستجوی کازمتیک..."
                aria-label="جستجوی کازمتیک"
                className="w-full pr-10 pl-4 py-2 rounded-md bg-surface-secondary border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:border-electric-purple focus:outline-none"
              />
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="h-full rounded-lg lc-glass lc-card-hover overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-square bg-surface-secondary overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded bg-surface-main/85 border font-title text-label-sm ${rarityBadgeClass(item.rarityStyle)}`}
                    >
                      {item.rarity}
                    </span>
                    {item.badgeTag && (
                      <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-surface-main/85 text-subtle-cyan font-mono-telemetry text-label-sm">
                        {item.badgeTag}
                      </span>
                    )}
                  </div>
                  <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                    <div>
                      <span className="font-title text-label-sm text-subtle-cyan">{item.categoryLabel}</span>
                      <h3 className="font-display text-title-lg text-on-surface mt-1">{item.name}</h3>
                      <p className="font-body text-body-md text-on-surface-variant mt-1 text-pretty">
                        {item.shortDesc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-2">
                      <span className="font-mono-telemetry text-title-md text-on-surface">
                        ${item.price.toFixed(2)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          aria-label={`پیش‌نمایش ${item.name}`}
                          className="w-9 h-9 rounded bg-surface-secondary border border-outline-variant hover:border-subtle-cyan flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-lg" aria-hidden="true">
                            visibility
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onAddToCart({
                              id: item.id,
                              name: item.name,
                              category: item.categoryLabel,
                              price: item.price,
                              image: item.image,
                            });
                            setCartOpen(true);
                          }}
                          className="px-3.5 py-2 rounded bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-sm cursor-pointer"
                        >
                          افزودن
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center rounded-xl lc-glass">
              <span className="material-symbols-outlined text-4xl text-subtle-cyan mb-2" aria-hidden="true">
                search_off
              </span>
              <p className="font-title text-title-lg text-on-surface">هیچ کازمتیکی با این فیلتر پیدا نشد</p>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                عبارت جستجو را تغییر دهید یا دسته‌بندی را روی «همه موارد» قرار دهید.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Creator Code Banner */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="rounded-xl lc-cta-gradient border border-electric-purple/40 p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-title text-label-sm text-subtle-cyan uppercase">حمایت از تولیدکنندگان محتوا</span>
              <h2 className="font-display text-headline-md text-on-surface">کد کریتور محبوب خود را وارد کنید</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                با ثبت کد کریتور، ۵٪ از مبلغ خرید شما مستقیماً به استریمر یا یوتیوبر مورد علاقه‌تان تعلق می‌گیرد و از تخفیف ویژه برخوردار می‌شوید.
              </p>
            </div>

            <form
              onSubmit={handleApplyCreator}
              className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm w-full lg:w-auto"
            >
              <input
                type="text"
                value={creatorInput}
                onChange={(e) => setCreatorInput(e.target.value)}
                placeholder="مثال: LUNARPRO"
                aria-label="کد کریتور"
                className="w-full sm:w-56 px-4 py-3 rounded-md bg-surface-main/90 border border-outline-variant text-on-surface font-mono-telemetry text-body-md focus:border-subtle-cyan focus:outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow whitespace-nowrap cursor-pointer"
              >
                اعمال کد
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Shopping Cart Drawer Modal */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-modal-title"
          className="fixed inset-0 z-50 flex justify-end bg-surface-main/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div className="w-full max-w-md h-full bg-surface-secondary border-r border-electric-purple/40 p-gutter-xl flex flex-col justify-between gap-gutter-lg overflow-y-auto">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between border-b border-outline-variant/60 pb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-subtle-cyan" aria-hidden="true">
                    shopping_bag
                  </span>
                  <h2 id="cart-modal-title" className="font-display text-headline-md text-on-surface">
                    سبد خرید ({cartCount})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="بستن سبد خرید"
                  className="w-9 h-9 rounded bg-surface-main border border-outline-variant flex items-center justify-center text-on-surface hover:border-electric-purple cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-12 text-center">
                  <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2" aria-hidden="true">
                    remove_shopping_cart
                  </span>
                  <p className="font-title text-title-md text-on-surface">سبد خرید شما خالی است</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg bg-surface-main/70 border border-outline-variant/70 p-3 flex items-center gap-3"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-md object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-title text-label-lg text-on-surface truncate">{item.name}</div>
                        <div className="font-title text-label-sm text-on-surface-variant">{item.category}</div>
                        <div className="font-mono-telemetry text-label-lg text-subtle-cyan mt-0.5">
                          ${(item.price * item.qty).toFixed(2)}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`حذف ${item.name}`}
                          className="text-on-surface-variant hover:text-error cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-base" aria-hidden="true">
                            delete
                          </span>
                        </button>
                        <div className="flex items-center gap-1.5 bg-surface-secondary border border-outline-variant rounded px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-5 h-5 flex items-center justify-center text-on-surface cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono-telemetry text-label-sm text-on-surface px-1">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-5 h-5 flex items-center justify-center text-on-surface cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-outline-variant/60 pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
                <span>جمع جزء:</span>
                <span className="font-mono-telemetry text-on-surface">${subtotal.toFixed(2)}</span>
              </div>
              {appliedCreator && (
                <div className="flex items-center justify-between font-body text-body-md text-success">
                  <span>تخفیف کد کریتور ({appliedCreator}):</span>
                  <span className="font-mono-telemetry">-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-center justify-between font-title text-title-lg text-on-surface pt-2 border-t border-outline-variant/40">
                <span>مبلغ قابل پرداخت:</span>
                <span className="font-mono-telemetry text-subtle-cyan">${total.toFixed(2)}</span>
              </div>
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-md bg-electric-purple hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                تکمیل و ثبت سفارش
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Item Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-surface-main/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="lc-modal-pop w-full max-w-lg rounded-xl lc-glass border border-electric-purple/50 overflow-hidden shadow-2xl">
            <div className="relative h-64 bg-surface-secondary">
              <SafeImage src={previewItem.image} alt={previewItem.name} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="بستن پیش‌نمایش"
                className="absolute top-3 left-3 w-9 h-9 rounded bg-surface-main/85 border border-outline-variant flex items-center justify-center text-on-surface hover:border-electric-purple cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-gutter-xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-title text-label-sm text-subtle-cyan">
                  {previewItem.categoryLabel} • {previewItem.rarity}
                </span>
                <span className="font-mono-telemetry text-title-lg text-on-surface">
                  ${previewItem.price.toFixed(2)}
                </span>
              </div>
              <h3 id="preview-modal-title" className="font-display text-headline-md text-on-surface">
                {previewItem.name}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">{previewItem.fullDesc}</p>
              <button
                type="button"
                onClick={() => {
                  onAddToCart({
                    id: previewItem.id,
                    name: previewItem.name,
                    category: previewItem.categoryLabel,
                    price: previewItem.price,
                    image: previewItem.image,
                  });
                  setPreviewItem(null);
                  setCartOpen(true);
                }}
                className="mt-2 w-full py-3 rounded-md bg-electric-purple hover:bg-primary text-on-electric-purple font-title text-label-lg lc-btn-glow cursor-pointer"
              >
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
