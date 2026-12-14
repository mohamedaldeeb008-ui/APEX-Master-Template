import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { PromotionalOffer, StoreProduct } from '../types/store';
import { formatPrice } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';

interface FavoritesDrawerProps {
  isOpen: boolean;
  products: StoreProduct[];
  activeOffers: PromotionalOffer[];
  currencyLabel: string;
  onClose: () => void;
  onRemoveFavorite: (productId: string) => void;
  onAddToCart: (product: StoreProduct, overridePrice?: number, originalPrice?: number) => void;
  onOpenDetails: (product: StoreProduct) => void;
}

export function FavoritesDrawer({
  isOpen,
  products,
  activeOffers,
  currencyLabel,
  onClose,
  onRemoveFavorite,
  onAddToCart,
  onOpenDetails,
}: FavoritesDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="قائمة المفضلة"
      className="fixed inset-0 z-50 flex justify-end bg-[#202020]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white text-[#202020] shadow-2xl border-r border-[#E5E0D5] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#E5E0D5] flex items-center justify-between gap-3 bg-[#F8F6F1]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#202020] text-[#C5A46D] flex items-center justify-center shrink-0">
              <Heart className="w-4 h-4 fill-[#C5A46D]" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#202020]">
                قائمة المفضلة
              </h2>
              <p className="text-xs text-[#6B6A66] tabular-nums">
                {products.length === 0
                  ? 'لا توجد منتجات محفوظة'
                  : `${products.length} ${products.length === 1 ? 'منتج محفوظ' : 'منتجات محفوظة'}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المفضلة"
            className="w-10 h-10 rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] flex items-center justify-center text-[#202020] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5] flex items-center justify-center text-[#8E6F3E]">
                <Heart className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <p className="font-display text-lg font-bold text-[#202020]">
                  قائمة المفضلة فارغة
                </p>
                <p className="text-sm text-[#6B6A66] max-w-xs">
                  اضغط على أيقونة القلب في أي منتج لحفظه والرجوع إليه ومقارنته لاحقاً.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm font-semibold cursor-pointer"
              >
                متابعة التصفح
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E0D5]">
              {products.map((product) => {
                const offer = activeOffers.find((o) => o.productId === product.id);
                const price = offer ? offer.discountedPrice : product.basePrice;
                return (
                  <li key={product.id} className="py-4 flex gap-3.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDetails(product);
                      }}
                      className="w-20 h-16 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.arabicName}
                        illustrationId={product.illustrationId}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenDetails(product);
                          }}
                          className="text-right min-w-0 cursor-pointer"
                        >
                          <h3 className="font-display text-sm font-bold text-[#202020] truncate hover:text-[#8E6F3E]">
                            {product.arabicName}
                          </h3>
                          <p className="text-xs text-[#6B6A66] truncate">{product.brand}</p>
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemoveFavorite(product.id)}
                          aria-label={`إزالة ${product.arabicName} من المفضلة`}
                          className="p-1.5 rounded-lg text-[#73726E] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-sm font-extrabold text-[#202020] tabular-nums">
                            {formatPrice(price, currencyLabel)}
                          </span>
                          {offer && (
                            <span className="text-[11px] font-mono tabular-nums text-[#8F8D87] line-through">
                              {formatPrice(offer.originalPrice, currencyLabel)}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onAddToCart(
                              product,
                              offer ? offer.discountedPrice : undefined,
                              offer ? offer.originalPrice : undefined
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                          <span>أضف للسلة</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
