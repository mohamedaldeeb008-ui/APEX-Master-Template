import { CategoryId, StoreCategoryConfig } from '../types/store';
import { ProductImage } from './ProductImage';

interface CategoryBarProps {
  categories: StoreCategoryConfig[];
  activeCategory: CategoryId | null;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoryBar({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryBarProps) {
  const visibleCategories = categories.filter((category) => category.enabled);

  if (visibleCategories.length === 0) return null;

  return (
    <section
      aria-label="أقسام المتجر الرئيسية"
      className="bg-[var(--store-bg)] border-b border-[var(--store-border)] py-3 sm:py-4"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 sm:gap-2.5">
          {visibleCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex flex-col items-center justify-between gap-1.5 p-2 sm:p-2.5 rounded-xl border transition-all duration-150 cursor-pointer text-center min-h-[86px] ${
                  isActive
                    ? 'bg-[var(--store-ink)] text-white border-[var(--store-accent)] shadow-sm'
                    : 'bg-[var(--store-surface)] text-[var(--store-ink)] border-[var(--store-border)] hover:border-[var(--store-accent)]'
                }`}
              >
                <div className="w-full aspect-[16/10] rounded-lg overflow-hidden bg-[var(--store-bg)] shrink-0">
                  <ProductImage
                    src={category.thumbnail}
                    alt={category.label}
                    fallbackTitle={category.label}
                    illustrationId={category.illustrationId}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <span className="font-display text-[11px] sm:text-xs font-bold leading-tight line-clamp-1 w-full">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
