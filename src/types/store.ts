export type CategoryId =
  | 'phones'
  | 'headphones'
  | 'playstation'
  | 'chargers-accessories'
  | 'other-electronics'
  | 'tvs-screens'
  | 'smartwatches'
  | 'tablets'
  | 'special-offers';

export interface StoreCategoryConfig {
  id: CategoryId;
  label: string;
  description: string;
  thumbnail: string;
  illustrationId?: string;
  enabled: boolean;
}

export interface StoreIdentityConfig {
  storeName: string;
  storeArabicName: string;
  tagline: string;
  whatsappNumber: string;
  currencyLabel: string;
  freeShippingThreshold: number;
  shippingFee: number;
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
  brandGroup?: string; // e.g., 'Samsung' | 'Apple iPhone' | 'Infinix' | 'Xiaomi' | 'Tecno' | 'OPPO' | 'Other'
  name: string;
  arabicName: string;
  category: Exclude<CategoryId, 'special-offers'>;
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
