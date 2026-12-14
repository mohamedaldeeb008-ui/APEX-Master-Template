import { ArrowLeftRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CategoryId,
  PromotionalOffer,
  StoreCategoryConfig,
  StoreIdentityConfig,
  StoreProduct,
} from '../types/store';
import { ProductCard } from './ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface ProductCatalogProps {
  products: StoreProduct[];
  categories: StoreCategoryConfig[];
  currencyLabel: string;
  storeConfig?: StoreIdentityConfig;
  activeOffers: PromotionalOffer[];
  searchQuery: string;
  favoriteIds: string[];
  compareIds: string[];
  onSearchChange: (value: string) => void;
  onSelectCategoryPage: (categoryId: CategoryId) => void;
  onToggleFavorite: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onOpenCompare: () => void;
  onOpenProductRequest: () => void;
  onAddToCart: (product: StoreProduct, overridePrice?: number, originalPrice?: number) => void;
  onOpenDetails: (product: StoreProduct) => void;
}

export function ProductCatalog({
  products,
  categories,
  currencyLabel,
  storeConfig,
  activeOffers,
  searchQuery,
  favoriteIds,
  compareIds,
  onSearchChange,
  onSelectCategoryPage,
  onToggleFavorite,
  onToggleCompare,
  onOpenCompare,
  onOpenProductRequest,
  onAddToCart,
  onOpenDetails,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | Exclude<CategoryId, 'special-offers'>>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedSpec, setSelectedSpec] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const enabledCategoryIds = useMemo(
    () => new Set(categories.filter((c) => c.enabled).map((c) => c.id)),
    [categories]
  );

  // Only show products from enabled categories
  const enabledProducts = useMemo(
    () => products.filter((p) => enabledCategoryIds.has(p.category)),
    [products, enabledCategoryIds]
  );

  const availableBrands = useMemo(() => {
    const set = new Set(enabledProducts.map((p) => p.brand));
    return ['all', ...Array.from(set)];
  }, [enabledProducts]);

  const availableSpecs = ['all', '5G', 'OLED', '4K', 'لاسلكي', 'شحن سريع', 'قيمنق'];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = enabledProducts.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (selectedBrand !== 'all' && product.brand !== selectedBrand) return false;
      if (selectedSpec !== 'all' && !product.specTags.includes(selectedSpec)) return false;

      const offer = activeOffers.find((o) => o.productId === product.id);
      const effectivePrice = offer ? offer.discountedPrice : product.basePrice;
      if (effectivePrice > maxPrice) return false;

      if (!query) return true;
      return (
        product.arabicName.toLowerCase().includes(query) ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.shortSpec.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
      if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
      return a.featuredRank - b.featuredRank;
    });
  }, [
    enabledProducts,
    selectedCategory,
    selectedBrand,
    selectedSpec,
    maxPrice,
    searchQuery,
    sortBy,
    activeOffers,
  ]);

  const remainingCategories = categories.filter(
    (c) => c.enabled && c.id !== 'special-offers'
  );

  return (
    <section id="catalog" className="bg-white py-10 sm:py-16 border-b border-[#E5E0D5]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Heading + Compare & Request Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#E5E0D5]">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#8E6F3E] mb-1">
              باقي الأقسام والتصنيفات · {filteredProducts.length} منتج
            </p>
            <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[#202020] [text-wrap:balance]">
              تصفح جميع المنتجات حسب القسم والمواصفات
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-lg bg-[#202020] text-[#C5A46D] text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>مقارنة ({compareIds.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenProductRequest}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-lg border border-[#D8D1C5] hover:border-[#202020] text-[#202020] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>اطلب منتجاً غير متوفر</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="pt-5 pb-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-nowrap">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#202020] text-white'
                : 'bg-[#F8F6F1] text-[#202020] border border-[#E5E0D5] hover:border-[#C5A46D]'
            }`}
          >
            جميع الأقسام
          </button>

          {remainingCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setSelectedCategory(cat.id as Exclude<CategoryId, 'special-offers'>)
                }
                className={`px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#202020] text-white'
                    : 'bg-[#F8F6F1] text-[#202020] border border-[#E5E0D5] hover:border-[#C5A46D]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Filters: Search, Brand, Specifications, Price, Sort */}
        <div className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6 sm:mb-8">
          {/* Search */}
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#73726E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث بالاسم أو المواصفات..."
              aria-label="بحث في الكتالوج"
              className="w-full pr-9 pl-8 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm text-[#202020] focus:border-[#C5A46D] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="مسح البحث"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1 text-[#73726E] hover:text-[#202020] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Brand Filter */}
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            aria-label="تصفية حسب الماركة"
            className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm font-medium text-[#202020] focus:border-[#C5A46D] focus:outline-none cursor-pointer"
          >
            {availableBrands.map((brand) => (
              <option key={brand} value={brand}>
                {brand === 'all' ? 'الماركة: الكل' : brand}
              </option>
            ))}
          </select>

          {/* Specification Filter */}
          <select
            value={selectedSpec}
            onChange={(e) => setSelectedSpec(e.target.value)}
            aria-label="تصفية حسب المواصفات"
            className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm font-medium text-[#202020] focus:border-[#C5A46D] focus:outline-none cursor-pointer"
          >
            {availableSpecs.map((spec) => (
              <option key={spec} value={spec}>
                {spec === 'all' ? 'المواصفة: الكل' : `مواصفة: ${spec}`}
              </option>
            ))}
          </select>

          {/* Price Tier Filter */}
          <select
            value={String(maxPrice)}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="تصفية حسب السعر"
            className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm font-medium text-[#202020] focus:border-[#C5A46D] focus:outline-none cursor-pointer"
          >
            <option value="10000">السعر: الكل</option>
            <option value="500">أقل من 500 {currencyLabel}</option>
            <option value="2000">أقل من 2,000 {currencyLabel}</option>
            <option value="4000">أقل من 4,000 {currencyLabel}</option>
            <option value="7000">أقل من 7,000 {currencyLabel}</option>
          </select>

          {/* Sort */}
          <div className="relative flex items-center">
            <SlidersHorizontal
              className="w-4 h-4 text-[#73726E] absolute right-3 pointer-events-none"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="ترتيب المنتجات"
              className="w-full pr-9 pl-3 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm font-medium text-[#202020] focus:border-[#C5A46D] focus:outline-none cursor-pointer"
            >
              <option value="featured">الأكثر مبيعاً</option>
              <option value="price-asc">السعر: من الأقل</option>
              <option value="price-desc">السعر: من الأعلى</option>
            </select>
          </div>
        </div>

        {/* Remaining Category Quick Cards */}
        {selectedCategory !== 'all' && (
          <div className="mb-6 flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5]">
            <span className="text-xs sm:text-sm font-semibold text-[#202020]">
              تستعرض الآن قسماً محدداً — هل تفضل فتح صفحة القسم المتخصصة؟
            </span>
            <button
              type="button"
              onClick={() => onSelectCategoryPage(selectedCategory)}
              className="text-xs sm:text-sm font-bold text-[#8E6F3E] hover:text-[#202020] whitespace-nowrap cursor-pointer"
            >
              فتح صفحة القسم ←
            </button>
          </div>
        )}

        {/* Product Grid */}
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
          <div className="py-14 px-6 text-center border border-[#E5E0D5] rounded-2xl bg-[#F8F6F1] space-y-4">
            <div className="space-y-1.5">
              <p className="font-display text-lg font-bold text-[#202020]">
                لم نجد منتجات مطابقة للفلاتر المختارة
              </p>
              <p className="text-sm text-[#6B6A66]">
                يمكنك إعادة ضبط الفلاتر أو طلب توفير المنتج غير المتوفر مباشرة.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setSelectedCategory('all');
                  setSelectedBrand('all');
                  setSelectedSpec('all');
                  setMaxPrice(10000);
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-lg bg-[#202020] text-white text-sm font-semibold cursor-pointer"
              >
                إعادة ضبط الفلاتر
              </button>
              <button
                type="button"
                onClick={onOpenProductRequest}
                className="px-5 py-2.5 min-h-[44px] rounded-lg border border-[#C5A46D] text-[#202020] text-sm font-semibold cursor-pointer"
              >
                اطلب توفير منتج غير متوفر
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
