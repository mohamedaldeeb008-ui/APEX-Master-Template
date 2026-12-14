import { Check, Heart, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ColorVariant,
  PromotionalOffer,
  StorageVariant,
  StoreIdentityConfig,
  StoreProduct,
} from '../types/store';
import { buildSingleProductWhatsAppUrl, formatPrice } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductDetailModalProps {
  product: StoreProduct | null;
  storeConfig: StoreIdentityConfig;
  activeOffer?: PromotionalOffer;
  isFavorite?: boolean;
  onToggleFavorite?: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (
    product: StoreProduct,
    storage: StorageVariant,
    color: ColorVariant,
    overridePrice?: number,
    originalPrice?: number
  ) => void;
}

export function ProductDetailModal({
  product,
  storeConfig,
  activeOffer,
  isFavorite = false,
  onToggleFavorite,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedStorage, setSelectedStorage] = useState<StorageVariant | null>(null);
  const [selectedColor, setSelectedColor] = useState<ColorVariant | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedStorage(product.storageOptions[0]);
      setSelectedColor(product.colorOptions[0]);
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product || !selectedStorage || !selectedColor) return null;

  const isDefaultStorage = selectedStorage.id === product.storageOptions[0]?.id;
  const baseCalculated = product.basePrice + selectedStorage.priceDelta;
  const hasDiscount = Boolean(activeOffer && isDefaultStorage);
  const finalPrice = hasDiscount && activeOffer ? activeOffer.discountedPrice : baseCalculated;

  const whatsappUrl = buildSingleProductWhatsAppUrl(
    product,
    selectedStorage,
    selectedColor,
    finalPrice,
    storeConfig
  );

  const handleAdd = () => {
    onAddToCart(
      product,
      selectedStorage,
      selectedColor,
      hasDiscount && activeOffer ? activeOffer.discountedPrice : undefined,
      hasDiscount && activeOffer ? activeOffer.originalPrice : undefined
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-[#202020]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl border border-[#E5E0D5] shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute left-3 top-3 sm:left-4 sm:top-4 z-10 flex items-center gap-2">
          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
              className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#202020] border-[#C5A46D] text-[#C5A46D]'
                  : 'bg-white/95 border-[#E5E0D5] text-[#202020] hover:border-[#C5A46D]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#C5A46D]' : ''}`} aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل المنتج"
            className="w-10 h-10 rounded-lg bg-white/95 hover:border-[#202020] border border-[#E5E0D5] flex items-center justify-center text-[#202020] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image Column */}
        <div className="md:col-span-6 bg-[#F8F6F1] flex flex-col justify-between">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <ProductImage
              src={product.image}
              alt={product.imageAlt}
              fallbackTitle={product.arabicName}
              illustrationId={product.illustrationId}
              className="w-full h-full object-cover"
            />
            {hasDiscount && activeOffer && (
              <span className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-[#202020] text-[#C5A46D] border border-[#C5A46D]/60 text-xs font-bold">
                خصم {activeOffer.discountPercent}%
              </span>
            )}
          </div>

          <div className="p-4 sm:p-6 border-t border-[#E5E0D5] bg-[#F8F6F1] space-y-3">
            <h4 className="font-display text-sm font-bold text-[#202020]">
              المواصفات التقنية الرئيسية
            </h4>
            <dl className="space-y-2 text-xs sm:text-sm">
              {(product.specRows ??
                (product.specs
                  ? [
                      { label: 'الشاشة', value: product.specs.display },
                      { label: 'المعالج', value: product.specs.processor },
                      { label: 'الكاميرا', value: product.specs.camera },
                      { label: 'البطارية', value: product.specs.battery },
                    ]
                  : [])
              ).map((row, idx, arr) => (
                <div
                  key={row.label}
                  className={`flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 ${
                    idx < arr.length - 1 ? 'border-b border-[#E5E0D5] pb-1.5' : ''
                  }`}
                >
                  <dt className="text-[#73726E] shrink-0">{row.label}</dt>
                  <dd className="text-[#202020] font-medium sm:text-left">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Purchase Module Column */}
        <div className="md:col-span-6 p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
          <div className="space-y-5">
            <div>
              <p className="text-xs text-[#6B6A66]">
                {product.brand} · {product.categoryLabel} ·{' '}
                <span className="text-[#8E6F3E] font-semibold">{product.availability}</span>
              </p>
              <h3 id="pdp-title" className="font-display text-2xl font-extrabold text-[#202020] mt-1">
                {product.arabicName}
              </h3>
              <p className="text-xs font-mono text-[#73726E] mt-0.5">{product.name}</p>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#202020] tabular-nums">
                {formatPrice(finalPrice, storeConfig.currencyLabel)}
              </span>
              {hasDiscount && activeOffer && (
                <span className="text-base font-mono tabular-nums text-[#8F8D87] line-through">
                  {formatPrice(activeOffer.originalPrice, storeConfig.currencyLabel)}
                </span>
              )}
              <span className="text-xs text-[#73726E]">السعر ({storeConfig.currencyLabel})</span>
            </div>

            <p className="text-sm text-[#6B6A66] leading-relaxed">{product.description}</p>

            {/* Storage / Variant Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-[#202020]">
                {product.variantGroupLabel ?? 'اختر السعة التخزينية'}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.storageOptions.map((option) => {
                  const active = option.id === selectedStorage.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedStorage(option)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#202020] text-white border-[#202020]'
                          : 'bg-white text-[#202020] border-[#E5E0D5] hover:border-[#C5A46D]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-[#202020]">
                اللون المختار:{' '}
                <span className="font-normal text-[#6B6A66]">{selectedColor.name}</span>
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colorOptions.map((color) => {
                  const active = color.id === selectedColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`اختر اللون ${color.name}`}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C5A46D] bg-[#F8F6F1] text-[#202020]'
                          : 'border-[#E5E0D5] bg-white text-[#6B6A66] hover:border-[#202020]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E5E0D5]">
            <div className="flex items-center gap-2 text-xs text-[#6B6A66]">
              <ShieldCheck className="w-4 h-4 text-[#8E6F3E] shrink-0" aria-hidden="true" />
              <span>{product.warranty}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  added
                    ? 'bg-[#C5A46D] text-[#202020]'
                    : 'bg-[#202020] hover:bg-[#353535] text-white'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>تمت الإضافة للسلة</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
                    <span>أضف إلى السلة</span>
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#D8D1C5] hover:border-[#202020] text-[#202020] text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#8E6F3E] shrink-0" />
                <span>اطلب مباشرة عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
