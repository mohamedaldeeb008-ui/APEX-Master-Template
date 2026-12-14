import { useEffect, useMemo, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { AdminModal } from './components/AdminModal';
import { CartDrawer } from './components/CartDrawer';
import { CategoryBar } from './components/CategoryBar';
import { CategoryDetailView } from './components/CategoryDetailView';
import { CompareModal } from './components/CompareModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ActiveOffersSection, ExpiredOffersSection } from './components/OffersSection';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductRequestModal } from './components/ProductRequestModal';
import { ProductShowcaseSection } from './components/ProductShowcaseSections';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_STORE_CONFIG,
  INITIAL_OFFERS,
  INITIAL_PRODUCTS,
} from './data/products';
import {
  CartItem,
  CategoryId,
  ColorVariant,
  CustomerCheckoutInfo,
  ProductRequestItem,
  StorageVariant,
  StoreCategoryConfig,
  StoreIdentityConfig,
  StoreProduct,
} from './types/store';

const CART_STORAGE_KEY = 'phone_world_cart_v1';
const CUSTOMER_STORAGE_KEY = 'phone_world_customer_v1';
const STORE_CONFIG_STORAGE_KEY = 'phone_world_config_v2';
const CATEGORIES_STORAGE_KEY = 'phone_world_categories_v2';
const PRODUCTS_STORAGE_KEY = 'phone_world_products_v2';
const FAVORITES_STORAGE_KEY = 'phone_world_favorites_v1';
const COMPARE_STORAGE_KEY = 'phone_world_compare_v1';
const REQUESTS_STORAGE_KEY = 'phone_world_requests_v1';

const DEFAULT_CUSTOMER: CustomerCheckoutInfo = {
  fullName: '',
  phone: '',
  city: '',
  address: '',
  notes: '',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [storeConfig, setStoreConfig] = useState<StoreIdentityConfig>(() => ({
    ...DEFAULT_STORE_CONFIG,
    ...readJson<Partial<StoreIdentityConfig>>(STORE_CONFIG_STORAGE_KEY, {}),
  }));
  const [categories, setCategories] = useState<StoreCategoryConfig[]>(() => {
    const saved = readJson<StoreCategoryConfig[] | null>(CATEGORIES_STORAGE_KEY, null);
    if (!Array.isArray(saved) || saved.length === 0) return DEFAULT_CATEGORIES;
    return DEFAULT_CATEGORIES.map((def) => {
      const match = saved.find((s) => s.id === def.id);
      return match ? { ...def, enabled: match.enabled } : def;
    });
  });
  const [products, setProducts] = useState<StoreProduct[]>(() => {
    const saved = readJson<StoreProduct[] | null>(PRODUCTS_STORAGE_KEY, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_PRODUCTS;
  });
  const [offers] = useState(INITIAL_OFFERS);

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readJson<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [customerInfo, setCustomerInfo] = useState<CustomerCheckoutInfo>(() => ({
    ...DEFAULT_CUSTOMER,
    ...readJson<Partial<CustomerCheckoutInfo>>(CUSTOMER_STORAGE_KEY, {}),
  }));
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readJson<string[]>(FAVORITES_STORAGE_KEY, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readJson<string[]>(COMPARE_STORAGE_KEY, [])
  );
  const [productRequests, setProductRequests] = useState<ProductRequestItem[]>(() =>
    readJson<ProductRequestItem[]>(REQUESTS_STORAGE_KEY, [])
  );

  const [activeCategoryView, setActiveCategoryView] = useState<CategoryId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<StoreProduct | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customerInfo));
    } catch {
      // Ignore storage errors
    }
  }, [customerInfo]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORE_CONFIG_STORAGE_KEY, JSON.stringify(storeConfig));
    } catch {
      // Ignore storage errors
    }
  }, [storeConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    } catch {
      // Ignore storage errors
    }
  }, [categories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage errors
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(productRequests));
    } catch {
      // Ignore storage errors
    }
  }, [productRequests]);

  // Ensure hidden categories cannot remain open
  useEffect(() => {
    if (!activeCategoryView) return;
    const cat = categories.find((c) => c.id === activeCategoryView);
    if (!cat || !cat.enabled) {
      setActiveCategoryView(null);
    }
  }, [categories, activeCategoryView]);

  const enabledCategoryIds = useMemo(
    () => new Set(categories.filter((c) => c.enabled).map((c) => c.id)),
    [categories]
  );

  const enabledProducts = useMemo(
    () => products.filter((p) => enabledCategoryIds.has(p.category)),
    [products, enabledCategoryIds]
  );

  const enabledProductIds = useMemo(
    () => new Set(enabledProducts.map((p) => p.id)),
    [enabledProducts]
  );

  const visibleOffers = useMemo(
    () => offers.filter((o) => enabledProductIds.has(o.productId)),
    [offers, enabledProductIds]
  );

  const activeOffers = useMemo(
    () => visibleOffers.filter((o) => o.expiresAtMs > nowMs),
    [visibleOffers, nowMs]
  );

  const isSpecialOffersEnabled = enabledCategoryIds.has('special-offers');

  const handleSelectCategoryPage = (categoryId: CategoryId) => {
    setActiveCategoryView(categoryId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setActiveCategoryView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: StoreProduct,
    storage?: StorageVariant,
    color?: ColorVariant,
    overridePrice?: number,
    originalPrice?: number
  ) => {
    const chosenStorage = storage ?? product.storageOptions[0];
    const chosenColor = color ?? product.colorOptions[0];
    const unitPrice = overridePrice ?? product.basePrice + chosenStorage.priceDelta;
    const key = `${product.id}__${chosenStorage.id}__${chosenColor.id}__${unitPrice}`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === key);
      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      const newItem: CartItem = {
        key,
        productId: product.id,
        brand: product.brand,
        name: product.name,
        arabicName: product.arabicName,
        image: product.image,
        illustrationId: product.illustrationId,
        storageId: chosenStorage.id,
        storageLabel: chosenStorage.label,
        colorId: chosenColor.id,
        colorName: chosenColor.name,
        colorHex: chosenColor.hex,
        unitPrice,
        originalUnitPrice: originalPrice,
        quantity: 1,
      };

      return [...prev, newItem];
    });
  };

  const handleQuickAddFromCard = (
    product: StoreProduct,
    overridePrice?: number,
    originalPrice?: number
  ) => {
    handleAddToCart(
      product,
      product.storageOptions[0],
      product.colorOptions[0],
      overridePrice,
      originalPrice
    );
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleToggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
  };

  const handleSubmitProductRequest = (
    productName: string,
    contactNumber: string,
    notes: string
  ) => {
    const newReq: ProductRequestItem = {
      id: `req-${Date.now()}`,
      productName,
      contactNumber,
      notes,
      createdAt: new Date().toISOString(),
    };
    setProductRequests((prev) => [newReq, ...prev]);
  };

  const handleToggleCategoryVisibility = (categoryId: CategoryId) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === categoryId ? { ...c, enabled: !c.enabled } : c))
    );
  };

  const handleUpdateProductPrice = (productId: string, nextPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, basePrice: nextPrice } : p))
    );
  };

  const handleAddProduct = (product: StoreProduct) => {
    setProducts((prev) => [product, ...prev]);
  };

  const handleResetAdminDefaults = () => {
    setStoreConfig(DEFAULT_STORE_CONFIG);
    setCategories(DEFAULT_CATEGORIES);
    setProducts(INITIAL_PRODUCTS);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const favoriteProducts = useMemo(
    () => enabledProducts.filter((p) => favoriteIds.includes(p.id)),
    [enabledProducts, favoriteIds]
  );

  const comparedProducts = useMemo(
    () => enabledProducts.filter((p) => compareIds.includes(p.id)),
    [enabledProducts, compareIds]
  );

  const featuredProducts = useMemo(
    () => enabledProducts.filter((p) => p.isFeatured).slice(0, 6),
    [enabledProducts]
  );

  const newArrivals = useMemo(
    () => enabledProducts.filter((p) => p.isNewArrival).slice(0, 6),
    [enabledProducts]
  );

  const bestSellers = useMemo(
    () => enabledProducts.filter((p) => p.isBestSeller).slice(0, 6),
    [enabledProducts]
  );

  const featuredPhone =
    products.find((p) => p.id === 'iphone-16-pro-max') ?? products[0];
  const promoConsole =
    products.find((p) => p.id === 'ps5-slim-disc') ?? products[1] ?? products[0];
  const promoHeadphones =
    products.find((p) => p.id === 'wh-pro-anc-headphones') ?? products[2] ?? products[0];

  const activeCategoryConfig = activeCategoryView
    ? categories.find((c) => c.id === activeCategoryView && c.enabled) ?? null
    : null;

  const activeModalOffer = activeProduct
    ? activeOffers.find((o) => o.productId === activeProduct.id)
    : undefined;

  return (
    <div dir="rtl" className="min-h-screen w-full max-w-full flex flex-col bg-[#F8F6F1] text-[#202020]">
      {/* 1. Header */}
      <Navbar
        storeConfig={storeConfig}
        cartCount={totalCartCount}
        favoritesCount={favoriteProducts.length}
        searchQuery={searchQuery}
        customerName={customerInfo.fullName}
        onGoHome={handleGoHome}
        onSearchChange={setSearchQuery}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Main Category Navigation — Directly Under Header */}
      <CategoryBar
        categories={categories}
        activeCategory={activeCategoryView}
        onSelectCategory={handleSelectCategoryPage}
      />

      <main className="flex-1">
        {activeCategoryConfig ? (
          <CategoryDetailView
            category={activeCategoryConfig}
            products={enabledProducts}
            offers={visibleOffers}
            activeOffers={activeOffers}
            currencyLabel={storeConfig.currencyLabel}
            storeConfig={storeConfig}
            nowMs={nowMs}
            searchQuery={searchQuery}
            favoriteIds={favoriteIds}
            compareIds={compareIds}
            onBackHome={handleGoHome}
            onToggleFavorite={handleToggleFavorite}
            onToggleCompare={handleToggleCompare}
            onOpenCompare={() => setIsCompareOpen(true)}
            onOpenProductRequest={() => setIsRequestModalOpen(true)}
            onAddToCart={handleQuickAddFromCard}
            onOpenDetails={(product) => setActiveProduct(product)}
          />
        ) : (
          <>
            {/* 3. Promotional Banners */}
            <HeroSection
              storeConfig={storeConfig}
              featuredPhone={featuredPhone}
              promoConsole={promoConsole}
              promoHeadphones={promoHeadphones}
              onSelectProduct={(product) => setActiveProduct(product)}
            />

            {/* 4. Active Special Offers */}
            {isSpecialOffersEnabled && (
              <ActiveOffersSection
                offers={visibleOffers}
                products={enabledProducts}
                currencyLabel={storeConfig.currencyLabel}
                nowMs={nowMs}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                onAddOfferToCart={(product, discountedPrice, originalPrice) =>
                  handleAddToCart(
                    product,
                    product.storageOptions[0],
                    product.colorOptions[0],
                    discountedPrice,
                    originalPrice
                  )
                }
                onOpenDetails={(product) => setActiveProduct(product)}
              />
            )}

            {/* 5. Featured Products */}
            <ProductShowcaseSection
              id="featured-products"
              eyebrow="اختيارات البوتيك المميزة"
              title="المنتجات المميزة"
              products={featuredProducts}
              currencyLabel={storeConfig.currencyLabel}
              storeConfig={storeConfig}
              activeOffers={activeOffers}
              favoriteIds={favoriteIds}
              compareIds={compareIds}
              surface="white"
              onToggleFavorite={handleToggleFavorite}
              onToggleCompare={handleToggleCompare}
              onAddToCart={handleQuickAddFromCard}
              onOpenDetails={(product) => setActiveProduct(product)}
            />

            {/* 6. Newly Added Products */}
            <ProductShowcaseSection
              id="new-arrivals"
              eyebrow="وصل حديثاً للمتجر"
              title="المنتجات المضافة حديثاً"
              products={newArrivals}
              currencyLabel={storeConfig.currencyLabel}
              storeConfig={storeConfig}
              activeOffers={activeOffers}
              favoriteIds={favoriteIds}
              compareIds={compareIds}
              surface="ivory"
              onToggleFavorite={handleToggleFavorite}
              onToggleCompare={handleToggleCompare}
              onAddToCart={handleQuickAddFromCard}
              onOpenDetails={(product) => setActiveProduct(product)}
            />

            {/* 7. Best-Selling Products */}
            <ProductShowcaseSection
              id="best-sellers"
              eyebrow="الأكثر طلباً وثقة"
              title="المنتجات الأكثر مبيعاً"
              products={bestSellers}
              currencyLabel={storeConfig.currencyLabel}
              storeConfig={storeConfig}
              activeOffers={activeOffers}
              favoriteIds={favoriteIds}
              compareIds={compareIds}
              surface="white"
              onToggleFavorite={handleToggleFavorite}
              onToggleCompare={handleToggleCompare}
              onAddToCart={handleQuickAddFromCard}
              onOpenDetails={(product) => setActiveProduct(product)}
            />

            {/* 8. Remaining Product Categories & Filters */}
            <ProductCatalog
              products={enabledProducts}
              categories={categories}
              currencyLabel={storeConfig.currencyLabel}
              storeConfig={storeConfig}
              activeOffers={activeOffers}
              searchQuery={searchQuery}
              favoriteIds={favoriteIds}
              compareIds={compareIds}
              onSearchChange={setSearchQuery}
              onSelectCategoryPage={handleSelectCategoryPage}
              onToggleFavorite={handleToggleFavorite}
              onToggleCompare={handleToggleCompare}
              onOpenCompare={() => setIsCompareOpen(true)}
              onOpenProductRequest={() => setIsRequestModalOpen(true)}
              onAddToCart={handleQuickAddFromCard}
              onOpenDetails={(product) => setActiveProduct(product)}
            />

            {/* Separate Expired Offers Section */}
            {isSpecialOffersEnabled && (
              <ExpiredOffersSection
                offers={visibleOffers}
                products={enabledProducts}
                currencyLabel={storeConfig.currencyLabel}
                nowMs={nowMs}
                onOpenDetails={(product) => setActiveProduct(product)}
              />
            )}
          </>
        )}
      </main>

      {/* 9. Footer */}
      <Footer
        storeConfig={storeConfig}
        categories={categories}
        onSelectCategoryPage={handleSelectCategoryPage}
        onOpenProductRequest={() => setIsRequestModalOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={activeProduct}
        storeConfig={storeConfig}
        activeOffer={activeModalOffer}
        isFavorite={activeProduct ? favoriteIds.includes(activeProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        products={favoriteProducts}
        activeOffers={activeOffers}
        currencyLabel={storeConfig.currencyLabel}
        onClose={() => setIsFavoritesOpen(false)}
        onRemoveFavorite={handleToggleFavorite}
        onAddToCart={handleQuickAddFromCard}
        onOpenDetails={(product) => setActiveProduct(product)}
      />

      <CompareModal
        isOpen={isCompareOpen}
        products={comparedProducts}
        activeOffers={activeOffers}
        currencyLabel={storeConfig.currencyLabel}
        onClose={() => setIsCompareOpen(false)}
        onRemoveCompare={handleToggleCompare}
        onClearCompare={() => setCompareIds([])}
        onAddToCart={handleQuickAddFromCard}
      />

      <ProductRequestModal
        isOpen={isRequestModalOpen}
        storeConfig={storeConfig}
        requests={productRequests}
        onSubmitRequest={handleSubmitProductRequest}
        onClose={() => setIsRequestModalOpen(false)}
      />

      <AdminModal
        isOpen={isAdminOpen}
        storeConfig={storeConfig}
        categories={categories}
        products={products}
        onSaveStoreConfig={setStoreConfig}
        onToggleCategory={handleToggleCategoryVisibility}
        onUpdateProductPrice={handleUpdateProductPrice}
        onAddProduct={handleAddProduct}
        onResetDefaults={handleResetAdminDefaults}
        onClose={() => setIsAdminOpen(false)}
      />

      <AccountModal
        isOpen={isAccountOpen}
        customerInfo={customerInfo}
        cartCount={totalCartCount}
        onSaveCustomerInfo={setCustomerInfo}
        onClose={() => setIsAccountOpen(false)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        storeConfig={storeConfig}
        customerInfo={customerInfo}
        onUpdateCustomerInfo={setCustomerInfo}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
