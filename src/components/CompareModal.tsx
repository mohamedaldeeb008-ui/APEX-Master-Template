import { ArrowLeftRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { PromotionalOffer, StoreProduct } from '../types/store';
import { formatPrice } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';

interface CompareModalProps {
  isOpen: boolean;
  products: StoreProduct[];
  activeOffers: PromotionalOffer[];
  currencyLabel: string;
  onClose: () => void;
  onRemoveCompare: (productId: string) => void;
  onClearCompare: () => void;
  onAddToCart: (product: StoreProduct, overridePrice?: number, originalPrice?: number) => void;
}

export function CompareModal({
  isOpen,
  products,
  activeOffers,
  currencyLabel,
  onClose,
  onRemoveCompare,
  onClearCompare,
  onAddToCart,
}: CompareModalProps) {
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
      aria-labelledby="compare-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-[#202020]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] flex flex-col bg-white text-[#202020] rounded-2xl border border-[#E5E0D5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#E5E0D5] bg-[#F8F6F1] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#202020] text-[#C5A46D] flex items-center justify-center shrink-0">
              <ArrowLeftRight className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="compare-modal-title" className="font-display text-base sm:text-lg font-extrabold">
                مقارنة المنتجات ({products.length} / 3)
              </h2>
              <p className="text-xs text-[#6B6A66]">
                قارن المواصفات والأسعار جنباً إلى جنب لاختيار الأنسب
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {products.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                className="px-3 py-2 min-h-[38px] rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] text-xs font-semibold text-[#6B6A66] hover:text-[#202020] cursor-pointer"
              >
                مسح المقارنة
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق نافذة المقارنة"
              className="w-10 h-10 rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] flex items-center justify-center text-[#202020] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {products.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="font-display text-lg font-bold text-[#202020]">
                لم تختر منتجات للمقارنة بعد
              </p>
              <p className="text-sm text-[#6B6A66]">
                اضغط على زر المقارنة في بطاقة أي منتج لإضافة حتى 3 منتجات ومقارنة مواصفاتها.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {products.map((product) => {
                const offer = activeOffers.find((o) => o.productId === product.id);
                const price = offer ? offer.discountedPrice : product.basePrice;
                const rows =
                  product.specRows ??
                  (product.specs
                    ? [
                        { label: 'الشاشة', value: product.specs.display },
                        { label: 'المعالج', value: product.specs.processor },
                        { label: 'الكاميرا', value: product.specs.camera },
                        { label: 'البطارية', value: product.specs.battery },
                      ]
                    : []);

                return (
                  <article
                    key={product.id}
                    className="rounded-2xl border border-[#E5E0D5] bg-[#F8F6F1]/60 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-[#F8F6F1] border-b border-[#E5E0D5]">
                        <ProductImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.arabicName}
                          illustrationId={product.illustrationId}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveCompare(product.id)}
                          aria-label={`إزالة ${product.arabicName} من المقارنة`}
                          className="absolute top-2.5 left-2.5 w-8 h-8 rounded-lg bg-white/95 border border-[#E5E0D5] hover:border-red-500 text-[#6B6A66] hover:text-red-600 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="p-4 space-y-3">
                        <div>
                          <span className="text-[11px] font-semibold text-[#8E6F3E] block">
                            {product.brand}
                          </span>
                          <h3 className="font-display text-base font-extrabold text-[#202020] leading-snug mt-0.5">
                            {product.arabicName}
                          </h3>
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-lg font-extrabold text-[#202020] tabular-nums">
                            {formatPrice(price, currencyLabel)}
                          </span>
                          {offer && (
                            <span className="text-xs font-mono text-[#8F8D87] line-through tabular-nums">
                              {formatPrice(offer.originalPrice, currencyLabel)}
                            </span>
                          )}
                        </div>

                        <dl className="space-y-2 pt-2 border-t border-[#E5E0D5] text-xs">
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#73726E]">القسم</dt>
                            <dd className="font-medium text-[#202020] text-left">
                              {product.categoryLabel}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#73726E]">التوفر</dt>
                            <dd className="font-medium text-[#202020]">{product.availability}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#73726E]">الضمان</dt>
                            <dd className="font-medium text-[#202020]">{product.warranty}</dd>
                          </div>
                          {rows.map((row) => (
                            <div key={row.label} className="pt-1.5 border-t border-[#E5E0D5]/70">
                              <dt className="text-[#73726E] mb-0.5">{row.label}</dt>
                              <dd className="font-medium text-[#202020] leading-relaxed">
                                {row.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>

                    <div className="p-4 pt-0">
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart(
                            product,
                            offer ? offer.discountedPrice : undefined,
                            offer ? offer.originalPrice : undefined
                          )
                        }
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                        <span>أضف إلى السلة</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
