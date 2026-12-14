import { Check, Clock, Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { PromotionalOffer, StoreProduct } from '../types/store';
import { formatPrice } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdownParts(expiresAtMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, expiresAtMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function formatArabicDate(timestampMs: number): string {
  return new Intl.DateTimeFormat('ar-LY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestampMs));
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

interface ActiveOffersSectionProps {
  offers: PromotionalOffer[];
  products: StoreProduct[];
  currencyLabel: string;
  nowMs: number;
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onAddOfferToCart: (product: StoreProduct, discountedPrice: number, originalPrice: number) => void;
  onOpenDetails: (product: StoreProduct) => void;
}

export function ActiveOffersSection({
  offers,
  products,
  currencyLabel,
  nowMs,
  favoriteIds,
  onToggleFavorite,
  onAddOfferToCart,
  onOpenDetails,
}: ActiveOffersSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const activeOffers = offers.filter((offer) => offer.expiresAtMs > nowMs);

  const handleAddDiscounted = (offer: PromotionalOffer, product: StoreProduct) => {
    onAddOfferToCart(product, offer.discountedPrice, offer.originalPrice);
    setRecentlyAddedId(offer.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === offer.id ? null : prev));
    }, 1400);
  };

  return (
    <section
      id="active-offers"
      aria-labelledby="active-offers-heading"
      className="bg-[var(--store-bg)] border-b border-[var(--store-border)] py-10 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 sm:pb-8 border-b border-[var(--store-border)]">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[var(--store-accent-text)] mb-1">
              عروض خاصة محدودة المدة · بيانات تجريبية
            </p>
            <h2
              id="active-offers-heading"
              className="font-display text-xl sm:text-3xl font-extrabold text-[var(--store-ink)] [text-wrap:balance]"
            >
              العروض الخاصة السارية
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[var(--store-ink-muted)] tabular-nums">
            {activeOffers.length > 0
              ? `${activeOffers.length} عروض متاحة قبل انتهاء الوقت`
              : 'لا توجد عروض سارية حالياً'}
          </p>
        </div>

        {activeOffers.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 pt-6 sm:pt-8">
            {activeOffers.map((offer) => {
              const product = products.find((p) => p.id === offer.productId);
              if (!product) return null;

              const countdown = getCountdownParts(offer.expiresAtMs, nowMs);
              const savings = offer.originalPrice - offer.discountedPrice;
              const justAdded = recentlyAddedId === offer.id;
              const isFav = favoriteIds.includes(product.id);

              return (
                <article
                  key={offer.id}
                  className="bg-[var(--store-surface)] rounded-2xl border border-[var(--store-border)] hover:border-[var(--store-accent)] hover:shadow-lg hover:shadow-black/5 overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-all duration-200"
                >
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:h-full bg-[var(--store-bg)] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onOpenDetails(product)}
                      aria-label={`عرض تفاصيل ${product.arabicName}`}
                      className="w-full h-full block cursor-pointer"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.arabicName}
                        illustrationId={product.illustrationId}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <span className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-[var(--store-ink)] text-[var(--store-accent)] border border-[var(--store-accent)]/60 text-xs font-bold tracking-wide">
                      خصم {offer.discountPercent}%
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(product.id)}
                      aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                      className={`absolute top-3 left-3 w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[var(--store-ink)] border-[var(--store-accent)] text-[var(--store-accent)]'
                          : 'bg-[var(--store-surface)]/95 border-[var(--store-border)] text-[var(--store-ink)]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-[var(--store-accent)]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="sm:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[var(--store-accent-text)]">
                          {offer.offerTitle}
                        </span>
                        <span className="font-semibold text-[var(--store-ink)]">عرض ساري</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenDetails(product)}
                        className="text-right w-full cursor-pointer group"
                      >
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-[var(--store-ink)] group-hover:text-[var(--store-accent-text)] transition-colors leading-snug">
                          {product.arabicName}
                        </h3>
                        <p className="text-xs text-[var(--store-ink-muted)] mt-1 leading-relaxed">
                          {offer.offerSubtitle}
                        </p>
                      </button>

                      {/* Strikethrough Original + New Discounted Price */}
                      <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                        <span className="font-display text-xl sm:text-2xl font-extrabold text-[var(--store-ink)] tabular-nums">
                          {formatPrice(offer.discountedPrice, currencyLabel)}
                        </span>
                        <span className="text-xs sm:text-sm font-mono tabular-nums text-[#8F8D87] line-through">
                          {formatPrice(offer.originalPrice, currencyLabel)}
                        </span>
                        <span className="text-xs font-semibold text-[var(--store-accent-text)] tabular-nums">
                          وفر {formatPrice(savings, currencyLabel)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--store-border-subtle)] text-[11px] text-[var(--store-ink-muted)]">
                        <div>
                          <span className="block text-[#8F8D87]">يبدأ العرض</span>
                          <span className="font-medium text-[var(--store-ink)]">
                            {formatArabicDate(offer.startsAtMs)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[#8F8D87]">ينتهي العرض</span>
                          <span className="font-medium text-[var(--store-ink)]">
                            {formatArabicDate(offer.expiresAtMs)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-[var(--store-border-subtle)]">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--store-ink)]">
                          <Clock className="w-3.5 h-3.5 text-[var(--store-accent)] shrink-0" aria-hidden="true" />
                          <span>الوقت المتبقي على انتهاء العرض</span>
                        </div>
                        <div dir="ltr" className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
                          {[
                            { value: padTwo(countdown.days), unit: 'يوم' },
                            { value: padTwo(countdown.hours), unit: 'ساعة' },
                            { value: padTwo(countdown.minutes), unit: 'دقيقة' },
                            { value: padTwo(countdown.seconds), unit: 'ثانية' },
                          ].map((block) => (
                            <div
                              key={block.unit}
                              className="py-1.5 px-1 rounded-lg bg-[var(--store-ink)] text-[var(--store-hero-text)] border border-[var(--store-accent)]/30"
                            >
                              <span className="block font-mono text-sm sm:text-base font-bold tabular-nums leading-tight text-[var(--store-accent)]">
                                {block.value}
                              </span>
                              <span className="block text-[10px] text-[var(--store-hero-muted)] mt-0.5">
                                {block.unit}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddDiscounted(offer, product)}
                          className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            justAdded
                              ? 'bg-[var(--store-accent)] text-[var(--store-ink)]'
                              : 'bg-[var(--store-ink)] hover:opacity-90 text-white'
                          }`}
                        >
                          {justAdded ? (
                            <>
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>أُضيف بسعر العرض</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4 text-[var(--store-accent)] shrink-0" aria-hidden="true" />
                              <span>أضف للسلة بالسعر المخفض</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenDetails(product)}
                          className="px-4 py-2.5 min-h-[44px] rounded-lg border border-[var(--store-border-strong)] hover:border-[var(--store-ink)] text-[var(--store-ink)] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                        >
                          التفاصيل
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 p-8 rounded-2xl border border-[var(--store-border)] bg-[var(--store-surface)] text-center space-y-2">
            <p className="font-display text-base sm:text-lg font-bold text-[var(--store-ink)]">
              لا توجد عروض سارية في الوقت الحالي
            </p>
            <p className="text-sm text-[var(--store-ink-muted)]">
              تابع أقسام المتجر أدناه أو تواصل معنا عبر واتساب للحصول على أحدث العروض.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

interface ExpiredOffersSectionProps {
  offers: PromotionalOffer[];
  products: StoreProduct[];
  currencyLabel: string;
  nowMs: number;
  onOpenDetails: (product: StoreProduct) => void;
}

export function ExpiredOffersSection({
  offers,
  products,
  currencyLabel,
  nowMs,
  onOpenDetails,
}: ExpiredOffersSectionProps) {
  const expiredOffers = offers.filter((offer) => offer.expiresAtMs <= nowMs);

  if (expiredOffers.length === 0) return null;

  return (
    <section
      id="expired-offers"
      aria-labelledby="expired-offers-heading"
      className="bg-[var(--store-surface-alt)] border-b border-[var(--store-border)] py-10 sm:py-14"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-[var(--store-border)]">
          <div>
            <p className="text-xs font-medium text-[var(--store-ink-subtle)] mb-1">
              عروض سابقة انتهت مدتها تلقائياً
            </p>
            <h2
              id="expired-offers-heading"
              className="font-display text-xl sm:text-2xl font-extrabold text-[var(--store-ink)]"
            >
              العروض المنتهية
            </h2>
          </div>

          <p className="text-xs text-[var(--store-ink-muted)] tabular-nums">
            {expiredOffers.length} {expiredOffers.length === 1 ? 'عرض منتهٍ' : 'عروض منتهية'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-6">
          {expiredOffers.map((offer) => {
            const product = products.find((p) => p.id === offer.productId);
            if (!product) return null;

            return (
              <article
                key={offer.id}
                className="bg-[var(--store-surface)]/90 rounded-2xl border border-[var(--store-border)] overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] bg-[var(--store-bg)] overflow-hidden">
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.arabicName}
                    illustrationId={product.illustrationId}
                    className="w-full h-full object-cover grayscale opacity-75"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-[var(--store-ink)] text-[var(--store-hero-text)] text-xs font-bold">
                    انتهى العرض
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--store-ink-subtle)]">
                      <span>{offer.offerTitle}</span>
                      <span className="font-bold text-[var(--store-ink)]">انتهى العرض</span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--store-ink)] leading-snug">
                      {product.arabicName}
                    </h3>

                    <p className="text-xs text-[var(--store-ink-muted)]">
                      انتهى في: {formatArabicDate(offer.expiresAtMs)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--store-border-subtle)] space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-[var(--store-ink-muted)]">
                        السعر الأساسي الحالي
                      </span>
                      <span className="font-display text-base sm:text-lg font-bold text-[var(--store-ink)] tabular-nums">
                        {formatPrice(product.basePrice, currencyLabel)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenDetails(product)}
                      className="w-full px-4 py-2.5 min-h-[44px] rounded-lg border border-[var(--store-border-strong)] bg-[var(--store-surface)] hover:border-[var(--store-ink)] text-[var(--store-ink)] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      عرض المنتج بالسعر الأساسي
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
