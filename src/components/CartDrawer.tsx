import {
  ArrowRight,
  Check,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CartItem, CustomerCheckoutInfo, StoreIdentityConfig } from '../types/store';
import {
  buildCartCheckoutMessage,
  buildCartCheckoutWhatsAppUrl,
  formatPrice,
} from '../utils/whatsapp';
import { ProductImage } from './ProductImage';
import { WhatsAppIcon } from './WhatsAppIcon';

type DrawerStep = 'cart' | 'checkout' | 'summary';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  storeConfig: StoreIdentityConfig;
  customerInfo: CustomerCheckoutInfo;
  onUpdateCustomerInfo: (info: CustomerCheckoutInfo) => void;
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  storeConfig,
  customerInfo,
  onUpdateCustomerInfo,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CustomerCheckoutInfo, string>>>({});
  const [formattedMessage, setFormattedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (items.length === 0 && step !== 'summary') {
      setStep('cart');
    }
  }, [isOpen, items.length, step]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shippingFee =
    items.length === 0 || subtotal >= storeConfig.freeShippingThreshold
      ? 0
      : storeConfig.shippingFee;
  const grandTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, storeConfig.freeShippingThreshold - subtotal);

  const validateCheckout = (): boolean => {
    const errors: Partial<Record<keyof CustomerCheckoutInfo, string>> = {};
    if (!customerInfo.fullName.trim()) {
      errors.fullName = 'يرجى إدخال الاسم الكامل';
    }
    if (!customerInfo.phone.trim() || customerInfo.phone.trim().length < 8) {
      errors.phone = 'يرجى إدخال رقم هاتف صحيح للتواصل';
    }
    if (!customerInfo.city.trim()) {
      errors.city = 'يرجى تحديد المدينة';
    }
    if (!customerInfo.address.trim()) {
      errors.address = 'يرجى كتابة العنوان أو المنطقة';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateCheckout()) return;

    const message = buildCartCheckoutMessage(
      items,
      customerInfo,
      subtotal,
      shippingFee,
      grandTotal,
      storeConfig
    );
    setFormattedMessage(message);
    setCopied(false);
    setStep('summary');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleFinishAndClear = () => {
    onClearCart();
    setStep('cart');
    onClose();
  };

  const whatsappCheckoutUrl = formattedMessage
    ? buildCartCheckoutWhatsAppUrl(formattedMessage, storeConfig.whatsappNumber)
    : '#';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="سلة المشتريات"
      className="fixed inset-0 z-50 flex justify-end bg-[#202020]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-white text-[#202020] shadow-2xl border-r border-[#E5E0D5] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#E5E0D5] bg-[#F8F6F1] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {step !== 'cart' && (
              <button
                type="button"
                onClick={() => setStep(step === 'summary' ? 'checkout' : 'cart')}
                aria-label="العودة للخطوة السابقة"
                className="w-10 h-10 rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] flex items-center justify-center text-[#202020] cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <div>
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#202020]">
                {step === 'cart' && 'سلة المشتريات'}
                {step === 'checkout' && 'بيانات التوصيل وإتمام الطلب'}
                {step === 'summary' && 'ملخص الطلب جاهز للإرسال'}
              </h2>
              <p className="text-xs text-[#6B6A66] tabular-nums">
                {totalQuantity === 0
                  ? 'السلة فارغة حالياً'
                  : `${totalQuantity} ${totalQuantity === 1 ? 'منتج' : 'منتجات'} مختارة`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="w-10 h-10 rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] flex items-center justify-center text-[#202020] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5] flex items-center justify-center text-[#8E6F3E]">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <p className="font-display text-lg font-bold text-[#202020]">
                  سلة المشتريات فارغة
                </p>
                <p className="text-sm text-[#6B6A66] max-w-xs">
                  أضف منتجاتك المختارة من المتجر لترتيب طلبك وإرساله مباشرة عبر واتساب.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                متابعة التسوق
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              {/* Free shipping notice */}
              <div className="p-3.5 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] text-xs sm:text-sm text-[#6B6A66]">
                {remainingForFreeShipping === 0 ? (
                  <span className="font-semibold text-[#8E6F3E]">
                    طلبك مؤهل للتوصيل المجاني لجميع المدن.
                  </span>
                ) : (
                  <span>
                    أضف منتجات بقيمة{' '}
                    <strong className="font-mono tabular-nums text-[#202020]">
                      {formatPrice(remainingForFreeShipping, storeConfig.currencyLabel)}
                    </strong>{' '}
                    للحصول على توصيل مجاني.
                  </span>
                )}
              </div>

              {/* Itemized Cart List */}
              <ul className="divide-y divide-[#E5E0D5]">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-3.5">
                    <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] overflow-hidden shrink-0">
                      <ProductImage
                        src={item.image}
                        alt={item.arabicName}
                        fallbackTitle={item.arabicName}
                        illustrationId={item.illustrationId}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display text-sm sm:text-base font-bold text-[#202020] truncate">
                            {item.arabicName}
                          </h3>
                          <p className="text-xs text-[#6B6A66] mt-0.5 truncate">
                            {item.storageLabel} · {item.colorName}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`حذف ${item.arabicName} من السلة`}
                          className="p-1.5 rounded-lg text-[#73726E] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#E5E0D5] rounded-lg overflow-hidden bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`زيادة كمية ${item.arabicName}`}
                            className="w-9 h-9 flex items-center justify-center text-[#202020] hover:bg-[#F8F6F1] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-9 text-center text-sm font-mono tabular-nums font-semibold text-[#202020]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`تقليل كمية ${item.arabicName}`}
                            className="w-9 h-9 flex items-center justify-center text-[#202020] hover:bg-[#F8F6F1] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-left">
                          <p className="font-display text-sm sm:text-base font-bold text-[#202020] tabular-nums">
                            {formatPrice(item.unitPrice * item.quantity, storeConfig.currencyLabel)}
                          </p>
                          {item.originalUnitPrice && item.originalUnitPrice > item.unitPrice && (
                            <p className="text-[11px] font-mono tabular-nums text-[#8F8D87] line-through">
                              {formatPrice(
                                item.originalUnitPrice * item.quantity,
                                storeConfig.currencyLabel
                              )}
                            </p>
                          )}
                          {item.quantity > 1 && (
                            <p className="text-[11px] text-[#6B6A66] tabular-nums">
                              {formatPrice(item.unitPrice, storeConfig.currencyLabel)} للقطعة
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#73726E] hover:text-red-600 transition-colors cursor-pointer"
                >
                  إفراغ السلة بالكامل
                </button>
              </div>
            </div>
          ) : step === 'checkout' ? (
            <form id="whatsapp-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <p className="text-sm text-[#6B6A66]">
                أدخل بيانات الاستلام لتجهيز رسالة طلب منسقة وإرسالها مباشرة لفريق المبيعات عبر واتساب.
              </p>

              <div className="space-y-1.5">
                <label htmlFor="cw-fullname" className="block text-xs font-bold text-[#202020]">
                  الاسم الكامل *
                </label>
                <input
                  id="cw-fullname"
                  type="text"
                  value={customerInfo.fullName}
                  onChange={(e) => {
                    onUpdateCustomerInfo({ ...customerInfo, fullName: e.target.value });
                    if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: undefined });
                  }}
                  placeholder="مثال: أحمد المنصوري"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm text-[#202020] focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                />
                {formErrors.fullName && (
                  <p className="text-xs text-red-600">{formErrors.fullName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cw-phone" className="block text-xs font-bold text-[#202020]">
                  رقم الهاتف *
                </label>
                <input
                  id="cw-phone"
                  type="tel"
                  dir="ltr"
                  value={customerInfo.phone}
                  onChange={(e) => {
                    onUpdateCustomerInfo({ ...customerInfo, phone: e.target.value });
                    if (formErrors.phone) setFormErrors({ ...formErrors, phone: undefined });
                  }}
                  placeholder={storeConfig.phonePlaceholder || '091XXXXXXX'}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm font-mono text-[#202020] text-right focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                />
                {formErrors.phone && <p className="text-xs text-red-600">{formErrors.phone}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="cw-city" className="block text-xs font-bold text-[#202020]">
                    المدينة *
                  </label>
                  <input
                    id="cw-city"
                    type="text"
                    value={customerInfo.city}
                    onChange={(e) => {
                      onUpdateCustomerInfo({ ...customerInfo, city: e.target.value });
                      if (formErrors.city) setFormErrors({ ...formErrors, city: undefined });
                    }}
                    placeholder={storeConfig.cityPlaceholder || 'طرابلس، بنغازي، مصراتة...'}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm text-[#202020] focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.city && <p className="text-xs text-red-600">{formErrors.city}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="cw-address" className="block text-xs font-bold text-[#202020]">
                    المنطقة / العنوان *
                  </label>
                  <input
                    id="cw-address"
                    type="text"
                    value={customerInfo.address}
                    onChange={(e) => {
                      onUpdateCustomerInfo({ ...customerInfo, address: e.target.value });
                      if (formErrors.address) setFormErrors({ ...formErrors, address: undefined });
                    }}
                    placeholder="اسم المنطقة والشارع"
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm text-[#202020] focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.address && (
                    <p className="text-xs text-red-600">{formErrors.address}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cw-notes" className="block text-xs font-bold text-[#202020]">
                  ملاحظات إضافية (اختياري)
                </label>
                <textarea
                  id="cw-notes"
                  rows={2}
                  value={customerInfo.notes}
                  onChange={(e) =>
                    onUpdateCustomerInfo({ ...customerInfo, notes: e.target.value })
                  }
                  placeholder="الوقت المفضل للتوصيل أو طلب تغليف هدية..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm text-[#202020] focus:bg-white focus:border-[#C5A46D] focus:outline-none resize-none"
                />
              </div>

              {/* Compact Order Preview */}
              <div className="p-4 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] space-y-2">
                <p className="text-xs font-bold text-[#202020]">المنتجات المشمولة في الطلب</p>
                <ul className="space-y-1 text-xs text-[#6B6A66]">
                  {items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-2">
                      <span className="truncate">
                        {item.quantity}× {item.arabicName} ({item.storageLabel})
                      </span>
                      <span className="font-mono tabular-nums text-[#202020] shrink-0">
                        {formatPrice(item.unitPrice * item.quantity, storeConfig.currencyLabel)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#F8F6F1] border border-[#C5A46D]/60 text-[#202020] space-y-1">
                <p className="font-display text-base font-bold">تم تجهيز ملخص طلبك بنجاح</p>
                <p className="text-xs sm:text-sm text-[#6B6A66]">
                  اضغط على زر الإرسال أدناه لفتح محادثة واتساب مع نص الطلب المنسق تلقائياً.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#202020]">نص رسالة الطلب المنسق</span>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6F3E] hover:text-[#202020] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>نسخ الملخص</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-4 rounded-xl bg-[#202020] text-[#F8F6F1] text-xs leading-relaxed whitespace-pre-wrap break-words font-sans border border-[#C5A46D]/30">
                  {formattedMessage}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary & Primary Action */}
        {items.length > 0 && (
          <div className="px-4 sm:px-6 py-4 border-t border-[#E5E0D5] bg-[#F8F6F1] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#6B6A66]">
                <span>المجموع الفرعي</span>
                <span className="font-mono tabular-nums text-[#202020]">
                  {formatPrice(subtotal, storeConfig.currencyLabel)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#6B6A66]">
                <span>الشحن السريع</span>
                <span className="font-mono tabular-nums text-[#202020]">
                  {shippingFee === 0 ? 'مجاني' : formatPrice(shippingFee, storeConfig.currencyLabel)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E5E0D5] flex items-center justify-between">
                <span className="font-display font-bold text-[#202020]">الإجمالي النهائي</span>
                <span className="font-display text-xl font-extrabold text-[#202020] tabular-nums">
                  {formatPrice(grandTotal, storeConfig.currencyLabel)}
                </span>
              </div>
            </div>

            {step === 'cart' && (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span>المتابعة لإتمام الطلب عبر واتساب</span>
              </button>
            )}

            {step === 'checkout' && (
              <button
                type="submit"
                form="whatsapp-checkout-form"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span>تجهيز ملخص الطلب للواتساب</span>
              </button>
            )}

            {step === 'summary' && (
              <div className="space-y-2">
                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm sm:text-base font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#C5A46D] shrink-0" />
                  <span>فتح واتساب وإرسال الطلب الآن</span>
                </a>
                <button
                  type="button"
                  onClick={handleFinishAndClear}
                  className="w-full py-2 text-xs font-medium text-[#6B6A66] hover:text-[#202020] transition-colors cursor-pointer"
                >
                  تأكيد الإرسال وإفراغ السلة
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
