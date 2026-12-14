export type CategoryId = string;

export interface StoreLogoConfig {
  type: 'monogram' | 'image';
  imageUrl?: string;
  monogramKind?: 'smartphone' | 'boutique' | 'generic';
}

export interface StoreThemeConfig {
  background: string;
  surface: string;
  surfaceMuted: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  accent: string;
  accentHover: string;
  accentText: string;
  border: string;
  borderStrong: string;
  borderSubtle: string;
  heroBg: string;
  heroCard: string;
  heroText: string;
  heroMuted: string;
}

export interface CategoryFilterCard {
  id: string;
  label: string;
  arabicSub?: string;
  matchField?: 'brandGroup' | 'brand' | 'subcategory' | 'category';
  matchValue?: string;
}

export interface CategoryAttributeFilter {
  id: string;
  label: string;
  field: 'brand' | 'screenSize' | 'panelType' | 'specTag' | 'subcategory';
  allLabel: string;
  options: string[];
}

export interface StoreCategoryConfig {
  id: CategoryId;
  label: string;
  description: string;
  thumbnail: string;
  illustrationId?: string;
  enabled: boolean;
  isSpecialOffers?: boolean;
  includeCategories?: string[];
  brandCardsTitle?: string;
  brandCards?: CategoryFilterCard[];
  subcategoriesTitle?: string;
  subcategories?: CategoryFilterCard[];
  attributeFilters?: CategoryAttributeFilter[];
}

export interface StoreIdentityConfig {
  storeId: string;
  slug: string;
  storeName: string;
  storeArabicName: string;
  tagline: string;
  description: string;
  logo: StoreLogoConfig;
  whatsappNumber: string;
  workingHours: string;
  currencyLabel: string;
  freeShippingThreshold: number;
  shippingFee: number;
  cityPlaceholder: string;
  phonePlaceholder: string;
  copyrightText: string;
  demoNoteText: string;
}

export interface HeroPromoBannerConfig {
  id: string;
  productId: string;
  eyebrow: string;
  targetHref: string;
}

export interface HeroConfig {
  headline: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  featuredProductId: string;
  featuredEyebrow: string;
  featuredCtaLabel: string;
  promoBanners: HeroPromoBannerConfig[];
}

export interface StoreFilterConfig {
  maxDefaultPrice: number;
  priceTiers: number[];
  specTags: string[];
}

export interface StorageVariant {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ColorVariant {
  id: string;
  name: string;
  hex: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductSpecs {
  display: string;
  processor: string;
  camera: string;
  battery: string;
}

export interface TvSpecs {
  screenSize: string;
  panelType: string;
}

export interface StoreProduct {
  id: string;
  brand: string;
  brandGroup?: string;
  name: string;
  arabicName: string;
  category: CategoryId;
  subcategory: string;
  categoryLabel: string;
  basePrice: number;
  image: string;
  illustrationId?: string;
  imageAlt: string;
  shortSpec: string;
  specTags: string[];
  description: string;
  availability: string;
  warranty: string;
  featuredRank: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  variantGroupLabel?: string;
  storageOptions: StorageVariant[];
  colorOptions: ColorVariant[];
  specs?: ProductSpecs;
  specRows?: ProductSpecRow[];
  tvSpecs?: TvSpecs;
}

export type SmartphoneProduct = StoreProduct;

export interface CartItem {
  key: string;
  productId: string;
  brand: string;
  name: string;
  arabicName: string;
  image: string;
  illustrationId?: string;
  storageId: string;
  storageLabel: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  unitPrice: number;
  originalUnitPrice?: number;
  quantity: number;
}

export interface CustomerCheckoutInfo {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
}

export interface PromotionalOffer {
  id: string;
  productId: string;
  offerTitle: string;
  offerSubtitle: string;
  discountPercent: number;
  originalPrice: number;
  discountedPrice: number;
  startsAtMs: number;
  expiresAtMs: number;
}

export interface ProductRequestItem {
  id: string;
  productName: string;
  contactNumber: string;
  notes: string;
  createdAt: string;
}

export interface StoreTenantConfig {
  identity: StoreIdentityConfig;
  theme: StoreThemeConfig;
  hero: HeroConfig;
  filterConfig: StoreFilterConfig;
  categories: StoreCategoryConfig[];
  products: StoreProduct[];
  offers: PromotionalOffer[];
}

/**
 * Future database / authentication contract (Phase 2).
 * Currently unused at runtime; defines the boundary for persisted orders and role-scoped merchant access.
 */
export interface StoreOrderRecord {
  id: string;
  storeId: string;
  items: CartItem[];
  customer: CustomerCheckoutInfo;
  subtotal: number;
  shippingFee: number;
  total: number;
  channel: 'whatsapp' | 'online';
  status: 'pending' | 'confirmed' | 'shipped' | 'cancelled';
  createdAt: string;
}

export interface StoreUserSession {
  uid: string;
  email: string;
  role: 'apex_super_admin' | 'store_owner' | 'store_staff' | 'customer';
  storeIds: string[];
}
