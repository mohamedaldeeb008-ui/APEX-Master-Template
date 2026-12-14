import { ArrowRight, ArrowLeftRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_SUBCATEGORIES,
  PHONE_BRANDS,
  TV_FILTER_OPTIONS,
} from '../data/products';
import {
  CategoryId,
  PromotionalOffer,
  StoreCategoryConfig,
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

export function CategoryDetailView({
  category,
  products,
  offers,
  activeOffers,
  currencyLabel,
  storeConfig,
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
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [tvBrand, setTvBrand] = useState<string>('الكل');
  const [tvSize, setTvSize] = useState<string>('الكل');
  const [tvType, setTvType] = useState<string>('الكل');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [selectedSpec, setSelectedSpec] = useState<string>('all');

  // Reset filters cleanly whenever category changes
  useEffect(() => {
    setSelectedBrand('all');
    setSelectedSubcategory('all');
    setTvBrand('الكل');
    setTvSize('الكل');
    setTvType('الكل');
    setMaxPrice(10000);
    setSelectedSpec('all');
  }, [category.id]);

  const categoryProducts = useMemo(() => {
    if (category.id === 'special-offers') return [];

    // Other Electronics also surfaces Smartwatches & Tablets subcategories as specified
    if (category.id === 'other-electronics') {
      return products.filter(
        (p) =>
          p.category === 'other-electronics' ||
          p.category === 'smartwatches' ||
          p.category === 'tablets'
      );
    }

    return products.filter((p) => p.category === category.id);
  }, [category.id, products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return categoryProducts.filter((product) => {
      // Phones brand card selection
      if (category.id === 'phones' && selectedBrand !== 'all') {
        const group = product.brandGroup ?? product.brand;
        if (group !== selectedBrand) return false;
      }

      // PlayStation, Headphones, Chargers, Other Electronics subcategories
      if (
        (category.id === 'playstation' ||
          category.id === 'headphones' ||
          category.id === 'chargers-accessories' ||
          category.id === 'other-electronics') &&
        selectedSubcategory !== 'all'
      ) {
        if (category.id === 'other-electronics') {
          if (selectedSubcategory === 'smartwatches' && product.category !== 'smartwatches') {
            return false;
          }
          if (selectedSubcategory === 'tablets' && product.category !== 'tablets') {
            return false;
          }
          if (
            (selectedSubcategory === 'speakers' || selectedSubcategory === 'gadgets') &&
            product.subcategory !== selectedSubcategory
          ) {
            return false;
          }
        } else if (product.subcategory !== selectedSubcategory) {
          return false;
        }
      }

      // TVs & Screens brand, screen size, and panel type
      if (category.id === 'tvs-screens') {
        if (tvBrand !== 'الكل' && product.brand !== tvBrand) return false;
        if (tvSize !== 'الكل' && product.tvSpecs?.screenSize !== tvSize) return false;
        if (tvType !== 'الكل' && product.tvSpecs?.panelType !== tvType) return false;
      }

      // Spec & Price filters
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
    category.id,
    categoryProducts,
    selectedBrand,
    selectedSubcategory,
    tvBrand,
    tvSize,
    tvType,
    selectedSpec,
    maxPrice,
    searchQuery,
    activeOffers,
  ]);

  if (category.id === 'special-offers') {
    return (
      <div id="category-view" className="bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-white border border-[#E5E0D5] hover:border-[#C5A46D] text-xs sm:text-sm font-semibold text-[#202020] cursor-pointer"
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

  const subcategories = CATEGORY_SUBCATEGORIES[category.id as CategoryId];

  return (
    <section id="category-view" className="bg-[#F8F6F1] py-8 sm:py-12 min-h-[65vh]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Breadcrumb & Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D5]">
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg bg-white border border-[#E5E0D5] hover:border-[#C5A46D] text-xs sm:text-sm font-semibold text-[#202020] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>العودة للرئيسية</span>
            </button>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202020]">
                {category.label}
              </h1>
              <p className="text-xs sm:text-sm text-[#6B6A66] mt-1">{category.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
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
            <span className="text-xs sm:text-sm font-mono tabular-nums text-[#6B6A66]">
              {filteredProducts.length} منتج
            </span>
          </div>
        </div>

        {/* Dedicated Phones Brand Cards */}
        {category.id === 'phones' && (
          <div className="space-y-3">
            <h2 className="font-display text-sm sm:text-base font-bold text-[#202020]">
              اختر الماركة
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {PHONE_BRANDS.map((brand) => {
                const active = selectedBrand === brand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setSelectedBrand(brand.id)}
                    className={`p-3 rounded-xl border text-right transition-all cursor-pointer min-h-[68px] flex flex-col justify-between ${
                      active
                        ? 'bg-[#202020] text-white border-[#C5A46D]'
                        : 'bg-white text-[#202020] border-[#E5E0D5] hover:border-[#C5A46D]'
                    }`}
                  >
                    <span className="font-display text-xs sm:text-sm font-bold block">
                      {brand.label}
                    </span>
                    <span
                      className={`text-[11px] block mt-0.5 ${
                        active ? 'text-[#C5A46D]' : 'text-[#73726E]'
                      }`}
                    >
                      {brand.arabicSub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dedicated Subcategories (PlayStation, Headphones, Chargers, Other Electronics) */}
        {subcategories && (
          <div className="space-y-2.5">
            <h2 className="font-display text-sm sm:text-base font-bold text-[#202020]">
              الأقسام الفرعية
            </h2>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap pb-1">
              {subcategories.map((sub) => {
                const active = selectedSubcategory === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubcategory(sub.id)}
                    className={`px-4 py-2 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#202020] text-white border-[#C5A46D]'
                        : 'bg-white text-[#202020] border-[#E5E0D5] hover:border-[#C5A46D]'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dedicated TVs & Screens Filters (Brand, Screen Size, Panel Type) */}
        {category.id === 'tvs-screens' && (
          <div className="p-4 rounded-2xl bg-white border border-[#E5E0D5] grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="tv-brand-filter" className="block text-xs font-bold text-[#202020] mb-1">
                الماركة
              </label>
              <select
                id="tv-brand-filter"
                value={tvBrand}
                onChange={(e) => setTvBrand(e.target.value)}
                className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm text-[#202020]"
              >
                {TV_FILTER_OPTIONS.brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tv-size-filter" className="block text-xs font-bold text-[#202020] mb-1">
                حجم الشاشة
              </label>
              <select
                id="tv-size-filter"
                value={tvSize}
                onChange={(e) => setTvSize(e.target.value)}
                className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm text-[#202020]"
              >
                {TV_FILTER_OPTIONS.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tv-type-filter" className="block text-xs font-bold text-[#202020] mb-1">
                نوع الشاشة
              </label>
              <select
                id="tv-type-filter"
                value={tvType}
                onChange={(e) => setTvType(e.target.value)}
                className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm text-[#202020]"
              >
                {TV_FILTER_OPTIONS.types.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Shared Price & Specification Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#E5E0D5]">
          <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
            <select
              value={String(maxPrice)}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="تصفية حسب السعر"
              className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-xs sm:text-sm font-medium text-[#202020]"
            >
              <option value="10000">السعر: الكل</option>
              <option value="500">أقل من 500 {currencyLabel}</option>
              <option value="2000">أقل من 2,000 {currencyLabel}</option>
              <option value="5000">أقل من 5,000 {currencyLabel}</option>
            </select>

            <select
              value={selectedSpec}
              onChange={(e) => setSelectedSpec(e.target.value)}
              aria-label="تصفية حسب المواصفات"
              className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-xs sm:text-sm font-medium text-[#202020]"
            >
              <option value="all">المواصفات: الكل</option>
              <option value="5G">5G</option>
              <option value="OLED">OLED</option>
              <option value="4K">4K</option>
              <option value="لاسلكي">لاسلكي</option>
              <option value="شحن سريع">شحن سريع</option>
              <option value="قيمنق">قيمنق</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenProductRequest}
            className="px-4 py-2 min-h-[40px] rounded-lg border border-[#C5A46D] text-[#202020] hover:bg-[#F8F6F1] text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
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
          <div className="p-12 rounded-2xl border border-[#E5E0D5] bg-white text-center space-y-4">
            <p className="font-display text-lg font-bold text-[#202020]">
              لا توجد منتجات مطابقة في هذا القسم حالياً
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('all');
                  setSelectedSubcategory('all');
                  setTvBrand('الكل');
                  setTvSize('الكل');
                  setTvType('الكل');
                  setMaxPrice(10000);
                  setSelectedSpec('all');
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-lg bg-[#202020] text-white text-sm font-semibold cursor-pointer"
              >
                عرض جميع منتجات القسم
              </button>
              <button
                type="button"
                onClick={onOpenProductRequest}
                className="px-5 py-2.5 min-h-[44px] rounded-lg border border-[#C5A46D] text-[#202020] text-sm font-semibold cursor-pointer"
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
