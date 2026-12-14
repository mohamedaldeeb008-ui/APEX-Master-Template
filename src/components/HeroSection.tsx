import { ArrowDownLeft } from 'lucide-react';
import {
  HeroConfig,
  PromotionalOffer,
  StoreIdentityConfig,
  StoreProduct,
} from '../types/store';
import { buildGeneralSupportWhatsAppUrl, formatPrice } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  storeConfig: StoreIdentityConfig;
  heroConfig: HeroConfig;
  products: StoreProduct[];
  activeOffers: PromotionalOffer[];
  onSelectProduct: (product: StoreProduct) => void;
}

export function HeroSection({
  storeConfig,
  heroConfig,
  products,
  activeOffers,
  onSelectProduct,
}: HeroSectionProps) {
  const featuredProduct =
    products.find((p) => p.id === heroConfig.featuredProductId) ?? products[0];

  if (!featuredProduct) return null;

  const featuredOffer = activeOffers.find((o) => o.productId === featuredProduct.id);
  const featuredPrice = featuredOffer
    ? featuredOffer.discountedPrice
    : featuredProduct.basePrice;

  return (
    <section
      id="hero"
      className="bg-[var(--store-hero-bg)] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Main Promotional Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-4 sm:gap-6">
            <p className="text-xs sm:text-sm font-semibold text-[var(--store-accent)] tracking-wide">
              {storeConfig.storeName} · {storeConfig.tagline}
            </p>

            <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-[3.15rem] font-extrabold leading-[1.28] sm:leading-[1.2] text-[var(--store-hero-text)] [text-wrap:balance]">
              {heroConfig.headline}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[var(--store-hero-muted)] leading-relaxed max-w-xl">
              {heroConfig.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={heroConfig.primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[var(--store-accent)] hover:bg-[var(--store-accent-hover)] text-[var(--store-ink)] text-sm sm:text-base font-bold transition-colors whitespace-nowrap"
              >
                <span>{heroConfig.primaryCtaLabel}</span>
                <ArrowDownLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={buildGeneralSupportWhatsAppUrl(storeConfig)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg border border-[var(--store-accent)]/50 bg-white/5 hover:bg-white/10 text-[var(--store-hero-text)] text-sm sm:text-base font-medium transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 text-[var(--store-accent)] shrink-0" />
                <span>{heroConfig.secondaryCtaLabel}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[340px] rounded-2xl overflow-hidden border border-[var(--store-accent)]/30 bg-[#171717] group">
              <ProductImage
                src={featuredProduct.image}
                alt={featuredProduct.imageAlt}
                fallbackTitle={featuredProduct.arabicName}
                illustrationId={featuredProduct.illustrationId}
                darkFallback
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-[var(--store-accent)] font-semibold mb-0.5">
                    {featuredOffer
                      ? `${heroConfig.featuredEyebrow} ${featuredOffer.discountPercent}% · ${featuredProduct.brand}`
                      : `${featuredProduct.categoryLabel} · ${featuredProduct.brand}`}
                  </p>
                  <p className="font-display text-base sm:text-xl font-bold text-white">
                    {featuredProduct.arabicName}
                  </p>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="text-sm sm:text-base font-mono font-bold tabular-nums text-[var(--store-hero-text)]">
                      {formatPrice(featuredPrice, storeConfig.currencyLabel)}
                    </span>
                    {featuredOffer && (
                      <span className="text-xs font-mono tabular-nums text-zinc-400 line-through">
                        {formatPrice(featuredOffer.originalPrice, storeConfig.currencyLabel)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(featuredProduct)}
                  className="self-start sm:self-auto px-4 py-2 min-h-[42px] rounded-lg bg-[var(--store-hero-text)] text-[var(--store-ink)] hover:bg-[var(--store-accent)] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {heroConfig.featuredCtaLabel}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Promotional Discount Banners */}
        {heroConfig.promoBanners.length > 0 && (
          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {heroConfig.promoBanners.map((banner) => {
              const bannerProduct = products.find((p) => p.id === banner.productId);
              if (!bannerProduct) return null;
              const bannerOffer = activeOffers.find((o) => o.productId === bannerProduct.id);
              const displayPrice = bannerOffer
                ? bannerOffer.discountedPrice
                : bannerProduct.basePrice;

              return (
                <a
                  key={banner.id}
                  href={banner.targetHref}
                  className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[var(--store-hero-card)] flex flex-col-reverse sm:grid sm:grid-cols-12 sm:items-stretch hover:border-[var(--store-accent)] transition-colors"
                >
                  <div className="sm:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-2.5">
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-[var(--store-accent)] block">
                        {bannerOffer
                          ? `خصم ${bannerOffer.discountPercent}% · ${banner.eyebrow}`
                          : banner.eyebrow}
                      </span>
                      <h2 className="font-display text-base sm:text-lg font-bold text-[var(--store-hero-text)] leading-snug">
                        {bannerProduct.arabicName}
                      </h2>
                      <p className="text-xs text-[#C8C4BC] line-clamp-1">
                        {bannerProduct.shortSpec}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-base font-bold text-white tabular-nums">
                        {formatPrice(displayPrice, storeConfig.currencyLabel)}
                      </span>
                      {bannerOffer && (
                        <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                          {formatPrice(bannerOffer.originalPrice, storeConfig.currencyLabel)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="aspect-[16/10] sm:aspect-auto sm:col-span-5 relative overflow-hidden bg-[#1D1D1D]">
                    <ProductImage
                      src={bannerProduct.image}
                      alt={bannerProduct.imageAlt}
                      fallbackTitle={bannerProduct.arabicName}
                      illustrationId={bannerProduct.illustrationId}
                      darkFallback
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
