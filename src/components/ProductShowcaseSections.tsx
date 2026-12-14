import { PromotionalOffer, StoreIdentityConfig, StoreProduct } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductShowcaseSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  products: StoreProduct[];
  currencyLabel: string;
  storeConfig?: StoreIdentityConfig;
  activeOffers: PromotionalOffer[];
  favoriteIds: string[];
  compareIds: string[];
  surface?: 'white' | 'ivory';
  onToggleFavorite: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (product: StoreProduct, overridePrice?: number, originalPrice?: number) => void;
  onOpenDetails: (product: StoreProduct) => void;
}

export function ProductShowcaseSection({
  id,
  eyebrow,
  title,
  products,
  currencyLabel,
  storeConfig,
  activeOffers,
  favoriteIds,
  compareIds,
  surface = 'white',
  onToggleFavorite,
  onToggleCompare,
  onAddToCart,
  onOpenDetails,
}: ProductShowcaseSectionProps) {
  if (products.length === 0) return null;

  return (
    <section
      id={id}
      className={`${
        surface === 'white' ? 'bg-[var(--store-surface)]' : 'bg-[var(--store-bg)]'
      } py-10 sm:py-16 border-b border-[var(--store-border)]`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 sm:pb-8 border-b border-[var(--store-border)]">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[var(--store-accent-text)] mb-1">
              {eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[var(--store-ink)] [text-wrap:balance]">
              {title}
            </h2>
          </div>

          <a
            href="#catalog"
            className="text-xs sm:text-sm font-semibold text-[var(--store-ink)] hover:text-[var(--store-accent-text)] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            استعراض باقي المنتجات ←
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 pt-6 sm:pt-8">
          {products.map((product) => {
            const offer = activeOffers.find((o) => o.productId === product.id);
            return (
              <ProductCard
                key={product.id}
                product={product}
                currencyLabel={currencyLabel}
                storeConfig={storeConfig}
                activeOffer={offer}
                isFavorite={favoriteIds.includes(product.id)}
                isCompared={compareIds.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onToggleCompare={onToggleCompare}
                onAddToCart={onAddToCart}
                onOpenDetails={onOpenDetails}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
