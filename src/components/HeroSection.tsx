import { ArrowDownLeft } from 'lucide-react';
import { StoreIdentityConfig, StoreProduct } from '../types/store';
import { buildGeneralSupportWhatsAppUrl, formatPrice } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  storeConfig: StoreIdentityConfig;
  featuredPhone: StoreProduct;
  promoConsole: StoreProduct;
  promoHeadphones: StoreProduct;
  onSelectProduct: (product: StoreProduct) => void;
}

export function HeroSection({
  storeConfig,
  featuredPhone,
  promoConsole,
  promoHeadphones,
  onSelectProduct,
}: HeroSectionProps) {
  return (
    <section id="hero" className="bg-[#202020] text-white border-b border-[#343434]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Main Promotional Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-4 sm:gap-6">
            <p className="text-xs sm:text-sm font-semibold text-[#C5A46D] tracking-wide">
              {storeConfig.storeName} · {storeConfig.tagline}
            </p>

            <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-[3.15rem] font-extrabold leading-[1.28] sm:leading-[1.2] text-[#F8F6F1] [text-wrap:balance]">
              فخامة الاختيار في عالم الهواتف والإلكترونيات
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#D8D4CC] leading-relaxed max-w-xl">
              تشكيلة منتقاة من أحدث الهواتف الذكية، أجهزة بلايستيشن، الشاشات الفائقة والصوتيات
              الأصلية بأسعار الدينار الليبي وضمان موثوق.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#active-offers"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[#C5A46D] hover:bg-[#D4B682] text-[#202020] text-sm sm:text-base font-bold transition-colors whitespace-nowrap"
              >
                <span>تصفح العروض الخاصة</span>
                <ArrowDownLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={buildGeneralSupportWhatsAppUrl(storeConfig)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg border border-[#C5A46D]/50 bg-white/5 hover:bg-white/10 text-[#F8F6F1] text-sm sm:text-base font-medium transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[340px] rounded-2xl overflow-hidden border border-[#C5A46D]/30 bg-[#171717] group">
              <ProductImage
                src={featuredPhone.image}
                alt={featuredPhone.imageAlt}
                fallbackTitle={featuredPhone.arabicName}
                darkFallback
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-[#C5A46D] font-semibold mb-0.5">
                    عرض خاص 12% · {featuredPhone.brand}
                  </p>
                  <p className="font-display text-base sm:text-xl font-bold text-white">
                    {featuredPhone.arabicName}
                  </p>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="text-sm sm:text-base font-mono font-bold tabular-nums text-[#F8F6F1]">
                      {formatPrice(5675, storeConfig.currencyLabel)}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-zinc-400 line-through">
                      {formatPrice(featuredPhone.basePrice, storeConfig.currencyLabel)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(featuredPhone)}
                  className="self-start sm:self-auto px-4 py-2 min-h-[42px] rounded-lg bg-[#F8F6F1] text-[#202020] hover:bg-[#C5A46D] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  عرض المواصفات
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Promotional Discount Banners */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <a
            href="#active-offers"
            className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#2A2A2A] flex flex-col-reverse sm:grid sm:grid-cols-12 sm:items-stretch hover:border-[#C5A46D] transition-colors"
          >
            <div className="sm:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-2.5">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#C5A46D] block">
                  خصم 15% · بلايستيشن والألعاب
                </span>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#F8F6F1] leading-snug">
                  {promoConsole.arabicName}
                </h2>
                <p className="text-xs text-[#C8C4BC] line-clamp-1">{promoConsole.shortSpec}</p>
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-base font-bold text-white tabular-nums">
                  {formatPrice(2285, storeConfig.currencyLabel)}
                </span>
                <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                  {formatPrice(promoConsole.basePrice, storeConfig.currencyLabel)}
                </span>
              </div>
            </div>
            <div className="aspect-[16/10] sm:aspect-auto sm:col-span-5 relative overflow-hidden bg-[#1D1D1D]">
              <ProductImage
                src={promoConsole.image}
                alt={promoConsole.imageAlt}
                fallbackTitle={promoConsole.arabicName}
                darkFallback
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </a>

          <a
            href="#active-offers"
            className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#2A2A2A] flex flex-col-reverse sm:grid sm:grid-cols-12 sm:items-stretch hover:border-[#C5A46D] transition-colors"
          >
            <div className="sm:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-2.5">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#C5A46D] block">
                  خصم 25% · عروض السماعات الفاخرة
                </span>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#F8F6F1] leading-snug">
                  {promoHeadphones.arabicName}
                </h2>
                <p className="text-xs text-[#C8C4BC] line-clamp-1">{promoHeadphones.shortSpec}</p>
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-base font-bold text-white tabular-nums">
                  {formatPrice(1085, storeConfig.currencyLabel)}
                </span>
                <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                  {formatPrice(promoHeadphones.basePrice, storeConfig.currencyLabel)}
                </span>
              </div>
            </div>
            <div className="aspect-[16/10] sm:aspect-auto sm:col-span-5 relative overflow-hidden bg-[#1D1D1D]">
              <ProductImage
                src={promoHeadphones.image}
                alt={promoHeadphones.imageAlt}
                fallbackTitle={promoHeadphones.arabicName}
                darkFallback
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
