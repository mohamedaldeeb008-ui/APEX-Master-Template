import { PHONE_WORLD_TENANT } from '../data/tenants/phoneWorld';
import {
  CartItem,
  CustomerCheckoutInfo,
  ProductRequestItem,
  StoreCategoryConfig,
  StoreIdentityConfig,
  StoreProduct,
  StoreTenantConfig,
} from '../types/store';

export const STORE_TENANTS_REGISTRY: Record<string, StoreTenantConfig> = {
  [PHONE_WORLD_TENANT.identity.slug]: PHONE_WORLD_TENANT,
};

export interface TenantStorageKeys {
  config: string;
  categories: string;
  products: string;
  cart: string;
  customer: string;
  favorites: string;
  compare: string;
  requests: string;
}

export function getTenantStorageKeys(slug: string): TenantStorageKeys {
  const safeSlug = slug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '') || 'default';
  const prefix = `apex_store_${safeSlug}`;
  return {
    config: `${prefix}_config_v1`,
    categories: `${prefix}_categories_v1`,
    products: `${prefix}_products_v1`,
    cart: `${prefix}_cart_v1`,
    customer: `${prefix}_customer_v1`,
    favorites: `${prefix}_favorites_v1`,
    compare: `${prefix}_compare_v1`,
    requests: `${prefix}_requests_v1`,
  };
}

const LEGACY_PHONE_WORLD_KEYS: Partial<TenantStorageKeys> = {
  config: 'phone_world_config_v2',
  categories: 'phone_world_categories_v2',
  products: 'phone_world_products_v2',
  cart: 'phone_world_cart_v1',
  customer: 'phone_world_customer_v1',
  favorites: 'phone_world_favorites_v1',
  compare: 'phone_world_compare_v1',
  requests: 'phone_world_requests_v1',
};

/**
 * Resolves the active store slug from the URL query (`?store=slug`), falling back to `phone-world`.
 * In future phases this can also resolve custom domains or subdomains before querying the backend DB.
 */
export function resolveActiveStoreSlug(): string {
  if (typeof window === 'undefined') {
    return PHONE_WORLD_TENANT.identity.slug;
  }
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('store')?.trim().toLowerCase();
  if (requested && STORE_TENANTS_REGISTRY[requested]) {
    return requested;
  }
  return PHONE_WORLD_TENANT.identity.slug;
}

export function getTenantSeedBySlug(slug: string): StoreTenantConfig {
  return STORE_TENANTS_REGISTRY[slug] ?? PHONE_WORLD_TENANT;
}

export function readTenantStorageJson<T>(
  tenantKey: string,
  legacyKey: string | undefined,
  allowLegacyFallback: boolean,
  fallback: T
): T {
  try {
    const raw = window.localStorage.getItem(tenantKey);
    if (raw) {
      return JSON.parse(raw) as T;
    }
    if (allowLegacyFallback && legacyKey) {
      const legacyRaw = window.localStorage.getItem(legacyKey);
      if (legacyRaw) {
        return JSON.parse(legacyRaw) as T;
      }
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function writeTenantStorageJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Frontend Repository Abstraction (Phase 1: LocalStorage + Seed Adapter).
 * Phase 2 can replace these methods with authenticated Firestore / Cloud SQL calls
 * without altering storefront UI components.
 */
export interface TenantLocalStoreRepository {
  slug: string;
  keys: TenantStorageKeys;
  seed: StoreTenantConfig;
  loadIdentity: () => StoreIdentityConfig;
  saveIdentity: (next: StoreIdentityConfig) => void;
  loadCategories: () => StoreCategoryConfig[];
  saveCategories: (next: StoreCategoryConfig[]) => void;
  loadProducts: () => StoreProduct[];
  saveProducts: (next: StoreProduct[]) => void;
  loadCart: () => CartItem[];
  saveCart: (next: CartItem[]) => void;
  loadCustomer: (defaultCustomer: CustomerCheckoutInfo) => CustomerCheckoutInfo;
  saveCustomer: (next: CustomerCheckoutInfo) => void;
  loadFavorites: () => string[];
  saveFavorites: (next: string[]) => void;
  loadCompare: () => string[];
  saveCompare: (next: string[]) => void;
  loadRequests: () => ProductRequestItem[];
  saveRequests: (next: ProductRequestItem[]) => void;
}

export function createTenantLocalRepository(slug: string): TenantLocalStoreRepository {
  const seed = getTenantSeedBySlug(slug);
  const keys = getTenantStorageKeys(seed.identity.slug);
  const allowLegacy = seed.identity.slug === 'phone-world';

  return {
    slug: seed.identity.slug,
    keys,
    seed,
    loadIdentity: () => {
      const saved = readTenantStorageJson<Partial<StoreIdentityConfig>>(
        keys.config,
        LEGACY_PHONE_WORLD_KEYS.config,
        allowLegacy,
        {}
      );
      return {
        ...seed.identity,
        ...saved,
        logo: {
          ...seed.identity.logo,
          ...(saved.logo ?? {}),
        },
      };
    },
    saveIdentity: (next) => writeTenantStorageJson(keys.config, next),
    loadCategories: () => {
      const saved = readTenantStorageJson<StoreCategoryConfig[] | null>(
        keys.categories,
        LEGACY_PHONE_WORLD_KEYS.categories,
        allowLegacy,
        null
      );
      if (!Array.isArray(saved) || saved.length === 0) return seed.categories;
      return seed.categories.map((def) => {
        const match = saved.find((s) => s.id === def.id);
        return match ? { ...def, enabled: match.enabled } : def;
      });
    },
    saveCategories: (next) => writeTenantStorageJson(keys.categories, next),
    loadProducts: () => {
      const saved = readTenantStorageJson<StoreProduct[] | null>(
        keys.products,
        LEGACY_PHONE_WORLD_KEYS.products,
        allowLegacy,
        null
      );
      return Array.isArray(saved) && saved.length > 0 ? saved : seed.products;
    },
    saveProducts: (next) => writeTenantStorageJson(keys.products, next),
    loadCart: () =>
      readTenantStorageJson<CartItem[]>(
        keys.cart,
        LEGACY_PHONE_WORLD_KEYS.cart,
        allowLegacy,
        []
      ),
    saveCart: (next) => writeTenantStorageJson(keys.cart, next),
    loadCustomer: (defaultCustomer) => ({
      ...defaultCustomer,
      ...readTenantStorageJson<Partial<CustomerCheckoutInfo>>(
        keys.customer,
        LEGACY_PHONE_WORLD_KEYS.customer,
        allowLegacy,
        {}
      ),
    }),
    saveCustomer: (next) => writeTenantStorageJson(keys.customer, next),
    loadFavorites: () =>
      readTenantStorageJson<string[]>(
        keys.favorites,
        LEGACY_PHONE_WORLD_KEYS.favorites,
        allowLegacy,
        []
      ),
    saveFavorites: (next) => writeTenantStorageJson(keys.favorites, next),
    loadCompare: () =>
      readTenantStorageJson<string[]>(
        keys.compare,
        LEGACY_PHONE_WORLD_KEYS.compare,
        allowLegacy,
        []
      ),
    saveCompare: (next) => writeTenantStorageJson(keys.compare, next),
    loadRequests: () =>
      readTenantStorageJson<ProductRequestItem[]>(
        keys.requests,
        LEGACY_PHONE_WORLD_KEYS.requests,
        allowLegacy,
        []
      ),
    saveRequests: (next) => writeTenantStorageJson(keys.requests, next),
  };
}
