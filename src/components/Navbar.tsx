import { Heart, Search, ShoppingBag, Store, User, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { StoreIdentityConfig } from '../types/store';

interface NavbarProps {
  storeConfig: StoreIdentityConfig;
  cartCount: number;
  favoritesCount: number;
  searchQuery: string;
  customerName: string;
  onGoHome: () => void;
  onSearchChange: (value: string) => void;
  onOpenAccount: () => void;
  onOpenFavorites: () => void;
  onOpenCart: () => void;
}

export function Navbar({
  storeConfig,
  cartCount,
  favoritesCount,
  searchQuery,
  customerName,
  onGoHome,
  onSearchChange,
  onOpenAccount,
  onOpenFavorites,
  onOpenCart,
}: NavbarProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('catalog') ?? document.getElementById('category-view');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileSearchOpen(false);
  };

  const renderLogoMark = () => {
    if (storeConfig.logo?.type === 'image' && storeConfig.logo.imageUrl) {
      return (
        <img
          src={storeConfig.logo.imageUrl}
          alt={storeConfig.storeName}
          className="w-full h-full object-cover"
        />
      );
    }
    if (storeConfig.logo?.monogramKind === 'boutique' || storeConfig.logo?.monogramKind === 'generic') {
      return <Store className="w-4 h-4 text-[var(--store-accent)]" aria-hidden="true" />;
    }
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--store-accent)"
        strokeWidth="1.9"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" strokeLinecap="round" />
      </svg>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--store-surface)]/95 backdrop-blur-md border-b border-[var(--store-border)] text-[var(--store-ink)]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Store Logo & Name */}
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 group min-h-[40px] cursor-pointer text-right"
        >
          <span className="w-8 h-8 rounded-lg bg-[var(--store-ink)] border border-[var(--store-accent)]/60 overflow-hidden flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
            {renderLogoMark()}
          </span>
          <span className="font-display text-[15px] sm:text-xl font-extrabold tracking-tight text-[var(--store-ink)]">
            {storeConfig.storeName}
          </span>
        </button>

        {/* Desktop Search Field */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative">
          <Search
            className="w-4 h-4 text-[var(--store-ink-subtle)] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن منتج، ماركة أو مواصفات..."
            aria-label="البحث في المتجر"
            className="w-full pr-10 pl-9 py-2 min-h-[40px] rounded-lg bg-[var(--store-bg)] border border-[var(--store-border)] text-sm text-[var(--store-ink)] placeholder:text-[var(--store-ink-subtle)] focus:border-[var(--store-accent)] focus:bg-[var(--store-surface)] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--store-ink-subtle)] hover:text-[var(--store-ink)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </form>

        {/* Actions: Mobile Search + Account + Favorites + Shopping Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label={mobileSearchOpen ? 'إغلاق البحث' : 'البحث في المتجر'}
            aria-expanded={mobileSearchOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--store-border)] bg-[var(--store-bg)] text-[var(--store-ink)] hover:border-[var(--store-accent)] transition-colors cursor-pointer"
          >
            {mobileSearchOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Search className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="حسابي وإدارة المتجر"
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 min-w-[40px] min-h-[40px] rounded-lg border border-[var(--store-border)] bg-[var(--store-bg)] hover:border-[var(--store-accent)] text-[var(--store-ink)] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-4 h-4 text-[var(--store-ink)] shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline max-w-[96px] truncate">
              {customerName.trim() ? customerName.trim().split(' ')[0] : 'حسابي'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenFavorites}
            aria-label={`المفضلة، ${favoritesCount} منتجات`}
            className="relative inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 min-w-[40px] min-h-[40px] rounded-lg border border-[var(--store-border)] bg-[var(--store-bg)] hover:border-[var(--store-accent)] text-[var(--store-ink)] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 shrink-0 ${
                favoritesCount > 0
                  ? 'text-[var(--store-accent)] fill-[var(--store-accent)]'
                  : 'text-[var(--store-ink)]'
              }`}
              aria-hidden="true"
            />
            <span className="hidden lg:inline">المفضلة</span>
            {favoritesCount > 0 && (
              <span className="font-mono tabular-nums text-[11px] font-bold text-[var(--store-ink)]">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`سلة التسوق، عدد المنتجات ${cartCount}`}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 min-h-[40px] rounded-lg bg-[var(--store-ink)] hover:opacity-90 text-white text-xs sm:text-sm font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[var(--store-accent)] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">السلة</span>
            <span className="font-mono tabular-nums text-xs bg-white/15 px-1.5 py-0.5 rounded">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="md:hidden border-t border-[var(--store-border)] bg-[var(--store-surface)] px-3.5 py-2.5">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[var(--store-ink-subtle)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="ابحث باسم المنتج أو الماركة..."
                aria-label="البحث في المتجر"
                className="w-full pr-9 pl-3 py-2 min-h-[40px] rounded-lg bg-[var(--store-bg)] border border-[var(--store-border)] text-sm text-[var(--store-ink)] placeholder:text-[var(--store-ink-subtle)] focus:border-[var(--store-accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 min-h-[40px] rounded-lg bg-[var(--store-ink)] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              بحث
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
