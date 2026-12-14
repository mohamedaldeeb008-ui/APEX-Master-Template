import { ArrowLeftRight, Check, Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_STORE_CONFIG } from '../data/products';
import { PromotionalOffer, StoreIdentityConfig, StoreProduct } from '../types/store';
import { buildSingleProductWhatsAppUrl, formatPrice } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: StoreProduct;
  currencyLabel: string;
  storeConfig?: StoreIdentityConfig;
  activeOffer?: PromotionalOffer;
  isFavorite: boolean;
  isCompared: boolean;
  onToggleFavorite: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (product: StoreProduct, overridePrice?: number, originalPrice?: number) => void;
  onOpenDetails: (product: StoreProduct) => void;
}

export function ProductCard({
  product,
  currencyLabel,
  storeConfig = DEFAULT_STORE_CONFIG,
  activeOffer,
  isFavorite,
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onAddToCart,
  onOpenDetails,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const displayPrice = activeOffer ? activeOffer.discountedPrice : product.basePrice;
  const originalPrice = activeOffer ? activeOffer.originalPrice : undefined;

  const handleQuickAdd = () => {
    onAddToCart(product, activeOffer?.discountedPrice, activeOffer?.originalPrice);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1300);
  };

  return (
    <article className="group flex flex-col bg-[var(--store-surface)] border border-[var(--store-border)] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5 hover:border-[var(--store-accent)]">
      {/* Large 4:3 Product Image (aspect ratio strictly preserved) */}
      <div className="relative aspect-[4/3] w-full bg-[var(--store-bg)] overflow-hidden">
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
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        {/* Discount Label when applicable */}
        {activeOffer && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[var(--store-ink)] text-[var(--store-accent)] border border-[var(--store-accent)]/60 text-xs font-bold tracking-wide pointer-events-none">
            خصم {activeOffer.discountPercent}%
          </span>
        )}

        {/* Favorite & Compare Actions */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-label={
              isFavorite
                ? `إزالة ${product.arabicName} من المفضلة`
                : `إضافة ${product.arabicName} للمفضلة`
            }
            aria-pressed={isFavorite}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[var(--store-ink)] border-[var(--store-accent)] text-[var(--store-accent)]'
                : 'bg-[var(--store-surface)]/95 border-[var(--store-border)] text-[var(--store-ink)] hover:border-[var(--store-accent)]'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isFavorite ? 'fill-[var(--store-accent)]' : ''}`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            aria-label={
              isCompared
                ? `إزالة ${product.arabicName} من المقارنة`
                : `إضافة ${product.arabicName} للمقارنة`
            }
            aria-pressed={isCompared}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              isCompared
                ? 'bg-[var(--store-accent)] border-[var(--store-accent)] text-[var(--store-ink)]'
                : 'bg-[var(--store-surface)]/95 border-[var(--store-border)] text-[var(--store-ink)] hover:border-[var(--store-accent)]'
            }`}
          >
            <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3.5">
        <div className="space-y-1.5">
          {/* Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--store-ink-subtle)]">
            <span className="truncate">{product.categoryLabel}</span>
            <span className="text-[var(--store-accent-text)] font-medium whitespace-nowrap shrink-0">
              {product.availability}
            </span>
          </div>

          {/* Product Name */}
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="text-right w-full cursor-pointer group/title"
          >
            <h3 className="font-display text-base sm:text-lg font-bold text-[var(--store-ink)] group-hover/title:text-[var(--store-accent-text)] transition-colors leading-snug">
              {product.arabicName}
            </h3>
            <p className="text-[11px] font-mono text-[var(--store-ink-subtle)] mt-0.5 truncate">
              {product.name}
            </p>
          </button>

          {/* Short Specifications */}
          <p className="text-xs sm:text-sm text-[#575652] line-clamp-1 pt-0.5">
            {product.shortSpec}
          </p>
        </div>

        {/* Price + Actions */}
        <div className="pt-3.5 border-t border-[var(--store-border-subtle)] space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg sm:text-xl font-extrabold text-[var(--store-ink)] tabular-nums">
                {formatPrice(displayPrice, currencyLabel)}
              </span>
              {originalPrice && (
                <span className="text-xs font-mono tabular-nums text-[#8F8D87] line-through">
                  {formatPrice(originalPrice, currencyLabel)}
                </span>
              )}
            </div>
            <span className="text-xs text-[var(--store-ink-subtle)] whitespace-nowrap">
              {product.storageOptions[0].label}
            </span>
          </div>

          <div className="grid grid-cols-12 gap-2">
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`col-span-7 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                justAdded
                  ? 'bg-[var(--store-accent)] text-[var(--store-ink)]'
                  : 'bg-[var(--store-ink)] hover:opacity-90 text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>تمت الإضافة</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[var(--store-accent)] shrink-0" aria-hidden="true" />
                  <span>أضف للسلة</span>
                </>
              )}
            </button>

            <a
              href={buildSingleProductWhatsAppUrl(
                product,
                product.storageOptions[0],
                product.colorOptions[0],
                displayPrice,
                storeConfig
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`اطلب ${product.arabicName} عبر واتساب`}
              className="col-span-5 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 min-h-[44px] rounded-lg border border-[var(--store-border-strong)] hover:border-[var(--store-ink)] text-[var(--store-ink)] text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0 text-[var(--store-accent-text)]" />
              <span>واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
