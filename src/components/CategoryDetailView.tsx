import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CategoryFilterCard,
  PromotionalOffer,
  StoreCategoryConfig,
  StoreFilterConfig,
  StoreIdentityConfig,
  StoreProduct,
} from '../types/store';
import { ActiveOffersSection, ExpiredOffersSection } from './OffersSection';
import { ProductCard } from './ProductCard';

interface CategoryDetailViewProps {
  category: StoreCategoryConfig;
  products: StoreProduct[];
  offers: PromotionalOffer[];
  activeOffers: PromotionalOffer[];
  currencyLabel: string;
  storeConfig?: StoreIdentityConfig;
  filterConfig?: StoreFilterConfig;
  nowMs: number;
  searchQuery: string;
  favoriteIds: string[];
  compareIds: string[];
  onBackHome: () => void;
  onToggleFavorite: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onOpenCompare: () => void;
  onOpenProductRequest: () => void;
  onAddToCart: (product: StoreProduct, overridePrice?: number, originalPrice?: number) => void;
  onOpenDetails: (product: StoreProduct) => void;
}

function matchesFilterCard(product: StoreProduct, card: CategoryFilterCard): boolean {
  const targetValue = card.matchValue ?? card.id;
  if (targetValue === 'all') return true;
  switch (card.matchField) {
    case 'brandGroup':
      return (product.brandGroup ?? product.brand) === targetValue;
    case 'brand':
      return product.brand === targetValue;
    case 'category':
      return product.category === targetValue;
    case 'subcategory':
    default:
      return product.subcategory === targetValue;
  }
}

export function CategoryDetailView({
  category,
  products,
  offers,
  activeOffers,
  currencyLabel,
  storeConfig,
  filterConfig,
  nowMs,
  searchQuery,
  favoriteIds,
  compareIds,
  onBackHome,
  onToggleFavorite,
  onToggleCompare,
  onOpenCompare,
  onOpenProductRequest,
  onAddToCart,
  onOpenDetails,
}: CategoryDetailViewProps) {
  const defaultMaxPrice = filterConfig?.maxDefaultPrice ?? 10000;
  const priceTiers = filterConfig?.priceTiers ?? [500, 2000, 5000];

  const [selectedBrandCardId, setSelectedBrandCardId] = useState<string>('all');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>('all');
  const [attributeSelections, setAttributeSelections] = useState<Record<string, string>>({});
  const [maxPrice, setMaxPrice] = useState<number>(defaultMaxPrice);
  const [selectedSpec, setSelectedSpec] = useState<string>('all');

  useEffect(() => {
    setSelectedBrandCardId('all');
    setSelectedSubcategoryId('all');
    setAttributeSelections({});
    setMaxPrice(defaultMaxPrice);
    setSelectedSpec('all');
  }, [category.id, defaultMaxPrice]);

  const categoryProducts = useMemo(() => {
    if (category.isSpecialOffers || category.id === 'special-offers') return [];
    if (category.includeCategories && category.includeCategories.length > 0) {
      return products.filter((p) => category.includeCategories!.includes(p.category));
    }
    return products.filter((p) => p.category === category.id);
  }, [category, products]);

  const availableSpecs = useMemo(() => {
    if (filterConfig?.specTags && filterConfig.specTags.length > 0) {
      return filterConfig.specTags;
    }
    return Array.from(new Set(categoryProducts.flatMap((p) => p.specTags)));
  }, [filterConfig, categoryProducts]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return categoryProducts.filter((product) => {
      // Declarative brand cards (e.g., Phones brands)
      if (category.brandCards && selectedBrandCardId !== 'all') {
        const card = category.brandCards.find((c) => c.id === selectedBrandCardId);
        if (card && !matchesFilterCard(product, card)) return false;
      }

      // Declarative subcategory pills (e.g., PlayStation, Headphones, Chargers, Other)
      if (category.subcategories && selectedSubcategoryId !== 'all') {
        const subCard = category.subcategories.find((c) => c.id === selectedSubcategoryId);
        if (subCard && !matchesFilterCard(product, subCard)) return false;
      }

      // Declarative attribute dropdown filters (e.g., TV brand, screen size, panel type)
      if (category.attributeFilters) {
        for (const filter of category.attributeFilters) {
          const chosen = attributeSelections[filter.id] ?? filter.allLabel;
          if (chosen === filter.allLabel) continue;
          if (filter.field === 'brand' && product.brand !== chosen) return false;
          if (filter.field === 'screenSize' && product.tvSpecs?.screenSize !== chosen) return false;
          if (filter.field === 'panelType' && product.tvSpecs?.panelType !== chosen) return false;
          if (filter.field === 'specTag' && !product.specTags.includes(chosen)) return false;
          if (filter.field === 'subcategory' && product.subcategory !== chosen) return false;
        }
      }

      if (selectedSpec !== 'all' && !product.specTags.includes(selectedSpec)) return false;

      const offer = activeOffers.find((o) => o.productId === product.id);
      const price = offer ? offer.discountedPrice : product.basePrice;
      if (price > maxPrice) return false;

      if (!query) return true;
      return (
        product.arabicName.toLowerCase().includes(query) ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.shortSpec.toLowerCase().includes(query)
      );
    });
  }, [
    category,
    categoryProducts,
    selectedBrandCardId,
    selectedSubcategoryId,
    attributeSelections,
    selectedSpec,
    maxPrice,
    searchQuery,
    activeOffers,
  ]);

  if (category.isSpecialOffers || category.id === 'special-offers') {
    return (
      <div id="category-view" className="bg-[var(--store-bg)]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[var(--store-surface)] border border-[var(--store-border)] hover:border-[var(--store-accent)] text-xs sm:text-sm font-semibold text-[var(--store-ink)] cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>العودة للرئيسية</span>
          </button>
        </div>

        <ActiveOffersSection
          offers={offers}
          products={products}
          currencyLabel={currencyLabel}
          nowMs={nowMs}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onAddOfferToCart={(product, discountedPrice, originalPrice) =>
            onAddToCart(product, discountedPrice, originalPrice)
          }
          onOpenDetails={onOpenDetails}
        />

        <ExpiredOffersSection
          offers={offers}
          products={products}
          currencyLabel={currencyLabel}
          nowMs={nowMs}
          onOpenDetails={onOpenDetails}
        />
      </div>
    );
  }

  return (
    <section id="category-view" className="bg-[var(--store-bg)] py-8 sm:py-12 min-h-[65vh]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Breadcrumb & Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--store-border)]">
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg bg-[var(--store-surface)] border border-[var(--store-border)] hover:border-[var(--store-accent)] text-xs sm:text-sm font-semibold text-[var(--store-ink)] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>العودة للرئيسية</span>
            </button>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--store-ink)]">
                {category.label}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--store-ink-muted)] mt-1">
                {category.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-lg bg-[var(--store-ink)] text-[var(--store-accent)] text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>مقارنة ({compareIds.length})</span>
              </button>
            )}
            <span className="text-xs sm:text-sm font-mono tabular-nums text-[var(--store-ink-muted)]">
              {filteredProducts.length} منتج
            </span>
          </div>
        </div>

        {/* Declarative Brand Cards */}
        {category.brandCards && category.brandCards.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-display text-sm sm:text-base font-bold text-[var(--store-ink)]">
              {category.brandCardsTitle ?? 'اختر الماركة'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {category.brandCards.map((brand) => {
                const active = selectedBrandCardId === brand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setSelectedBrandCardId(brand.id)}
                    className={`p-3 rounded-xl border text-right transition-all cursor-pointer min-h-[68px] flex flex-col justify-between ${
                      active
                        ? 'bg-[var(--store-ink)] text-white border-[var(--store-accent)]'
                        : 'bg-[var(--store-surface)] text-[var(--store-ink)] border-[var(--store-border)] hover:border-[var(--store-accent)]'
                    }`}
                  >
                    <span className="font-display text-xs sm:text-sm font-bold block">
                      {brand.label}
                    </span>
                    {brand.arabicSub && (
                      <span
                        className={`text-[11px] block mt-0.5 ${
                          active ? 'text-[var(--store-accent)]' : 'text-[var(--store-ink-subtle)]'
                        }`}
                      >
                        {brand.arabicSub}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Declarative Subcategories */}
        {category.subcategories && category.subcategories.length > 0 && (
          <div className="space-y-2.5">
            <h2 className="font-display text-sm sm:text-base font-bold text-[var(--store-ink)]">
              {category.subcategoriesTitle ?? 'الأقسام الفرعية'}
            </h2>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap pb-1">
              {category.subcategories.map((sub) => {
                const active = selectedSubcategoryId === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubcategoryId(sub.id)}
                    className={`px-4 py-2 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[var(--store-ink)] text-white border-[var(--store-accent)]'
                        : 'bg-[var(--store-surface)] text-[var(--store-ink)] border-[var(--store-border)] hover:border-[var(--store-accent)]'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Declarative Attribute Dropdowns */}
        {category.attributeFilters && category.attributeFilters.length > 0 && (
          <div className="p-4 rounded-2xl bg-[var(--store-surface)] border border-[var(--store-border)] grid grid-cols-1 sm:grid-cols-3 gap-3">
            {category.attributeFilters.map((filter) => (
              <div key={filter.id}>
                <label
                  htmlFor={filter.id}
                  className="block text-xs font-bold text-[var(--store-ink)] mb-1"
                >
                  {filter.label}
                </label>
                <select
                  id={filter.id}
                  value={attributeSelections[filter.id] ?? filter.allLabel}
                  onChange={(e) =>
                    setAttributeSelections((prev) => ({
                      ...prev,
                      [filter.id]: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[var(--store-border)] bg-[var(--store-bg)] text-sm text-[var(--store-ink)]"
                >
                  {filter.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        {/* Shared Price & Specification Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[var(--store-surface)] border border-[var(--store-border)]">
          <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
            <select
              value={String(maxPrice)}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="تصفية حسب السعر"
              className="px-3 py-2 min-h-[40px] rounded-lg border border-[var(--store-border)] bg-[var(--store-bg)] text-xs sm:text-sm font-medium text-[var(--store-ink)]"
            >
              <option value={String(defaultMaxPrice)}>السعر: الكل</option>
              {priceTiers.map((tier) => (
                <option key={tier} value={String(tier)}>
                  أقل من {tier.toLocaleString('en-US')} {currencyLabel}
                </option>
              ))}
            </select>

            <select
              value={selectedSpec}
              onChange={(e) => setSelectedSpec(e.target.value)}
              aria-label="تصفية حسب المواصفات"
              className="px-3 py-2 min-h-[40px] rounded-lg border border-[var(--store-border)] bg-[var(--store-bg)] text-xs sm:text-sm font-medium text-[var(--store-ink)]"
            >
              <option value="all">المواصفات: الكل</option>
              {availableSpecs.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenProductRequest}
            className="px-4 py-2 min-h-[40px] rounded-lg border border-[var(--store-accent)] text-[var(--store-ink)] hover:bg-[var(--store-bg)] text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            اطلب منتجاً غير متوفر
          </button>
        </div>

        {/* Category Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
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
        ) : (
          <div className="p-12 rounded-2xl border border-[var(--store-border)] bg-[var(--store-surface)] text-center space-y-4">
            <p className="font-display text-lg font-bold text-[var(--store-ink)]">
              لا توجد منتجات مطابقة في هذا القسم حالياً
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedBrandCardId('all');
                  setSelectedSubcategoryId('all');
                  setAttributeSelections({});
                  setMaxPrice(defaultMaxPrice);
                  setSelectedSpec('all');
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-lg bg-[var(--store-ink)] text-white text-sm font-semibold cursor-pointer"
              >
                عرض جميع منتجات القسم
              </button>
              <button
                type="button"
                onClick={onOpenProductRequest}
                className="px-5 py-2.5 min-h-[44px] rounded-lg border border-[var(--store-accent)] text-[var(--store-ink)] text-sm font-semibold cursor-pointer"
              >
                طلب توفير منتج خاص
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
