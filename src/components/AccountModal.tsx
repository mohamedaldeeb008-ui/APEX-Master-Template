import { Check, Settings, ShoppingBag, User, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DEFAULT_STORE_CONFIG } from '../data/products';
import { CustomerCheckoutInfo, StoreIdentityConfig } from '../types/store';

interface AccountModalProps {
  isOpen: boolean;
  storeConfig?: StoreIdentityConfig;
  customerInfo: CustomerCheckoutInfo;
  cartCount: number;
  onSaveCustomerInfo: (info: CustomerCheckoutInfo) => void;
  onClose: () => void;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
}

export function AccountModal({
  isOpen,
  storeConfig = DEFAULT_STORE_CONFIG,
  customerInfo,
  cartCount,
  onSaveCustomerInfo,
  onClose,
  onOpenCart,
  onOpenAdmin,
}: AccountModalProps) {
  const [draft, setDraft] = useState<CustomerCheckoutInfo>(customerInfo);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(customerInfo);
      setSaved(false);
    }
  }, [isOpen, customerInfo]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveCustomerInfo(draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#202020]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white text-[#202020] rounded-2xl border border-[#E5E0D5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 border-b border-[#E5E0D5] bg-[#F8F6F1] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#202020] text-[#C5A46D] flex items-center justify-center shrink-0">
              <User className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="account-modal-title" className="font-display text-base sm:text-lg font-extrabold">
                حساب العميل وبيانات التوصيل
              </h2>
              <p className="text-xs text-[#6B6A66]">
                تُحفظ بياناتك محلياً لتعبئة طلبات واتساب تلقائياً
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة الحساب"
            className="w-10 h-10 rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] flex items-center justify-center text-[#202020] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="acc-name" className="block text-xs font-bold text-[#202020]">
              الاسم الكامل
            </label>
            <input
              id="acc-name"
              type="text"
              value={draft.fullName}
              onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
              placeholder="مثال: أحمد المنصوري"
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm focus:bg-white focus:border-[#C5A46D] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="acc-phone" className="block text-xs font-bold text-[#202020]">
              رقم الهاتف
            </label>
            <input
              id="acc-phone"
              type="tel"
              dir="ltr"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              placeholder={storeConfig.phonePlaceholder || '091XXXXXXX'}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[var(--store-border)] bg-[var(--store-bg)] text-sm font-mono text-right focus:bg-[var(--store-surface)] focus:border-[var(--store-accent)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="acc-city" className="block text-xs font-bold text-[#202020]">
                المدينة
              </label>
              <input
                id="acc-city"
                type="text"
                value={draft.city}
                onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                placeholder={storeConfig.cityPlaceholder || 'طرابلس، بنغازي، مصراتة...'}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm focus:bg-white focus:border-[#C5A46D] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="acc-address" className="block text-xs font-bold text-[#202020]">
                الحي / العنوان
              </label>
              <input
                id="acc-address"
                type="text"
                value={draft.address}
                onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                placeholder="اسم المنطقة والشارع"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm focus:bg-white focus:border-[#C5A46D] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
                  <span>تم حفظ البيانات</span>
                </>
              ) : (
                <span>حفظ بيانات الحساب</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] hover:border-[#202020] text-[#202020] text-sm font-medium transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#8E6F3E] shrink-0" aria-hidden="true" />
              <span>سلة المشتريات ({cartCount})</span>
            </button>
          </div>

          <div className="pt-4 border-t border-[#E5E0D5] flex items-center justify-between gap-3">
            <span className="text-xs text-[#6B6A66]">إدارة المتجر والأقسام الظاهرة</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdmin();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-[#F8F6F1] border border-[#C5A46D]/60 hover:bg-[#202020] hover:text-[#C5A46D] text-[#202020] text-xs font-bold transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>لوحة تحكم المتجر</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
