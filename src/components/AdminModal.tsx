import { Check, Eye, EyeOff, Plus, RotateCcw, Settings, Shield, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CategoryId,
  StoreCategoryConfig,
  StoreIdentityConfig,
  StoreProduct,
} from '../types/store';

type AdminTab = 'categories' | 'identity' | 'products';

interface AdminModalProps {
  isOpen: boolean;
  storeConfig: StoreIdentityConfig;
  categories: StoreCategoryConfig[];
  products: StoreProduct[];
  onSaveStoreConfig: (next: StoreIdentityConfig) => void;
  onToggleCategory: (categoryId: CategoryId) => void;
  onUpdateProductPrice: (productId: string, nextPrice: number) => void;
  onAddProduct: (product: StoreProduct) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export function AdminModal({
  isOpen,
  storeConfig,
  categories,
  products,
  onSaveStoreConfig,
  onToggleCategory,
  onUpdateProductPrice,
  onAddProduct,
  onResetDefaults,
  onClose,
}: AdminModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('categories');
  const [draftConfig, setDraftConfig] = useState<StoreIdentityConfig>(storeConfig);
  const [configSaved, setConfigSaved] = useState(false);

  // Quick Add Demo Product State
  const [newArabicName, setNewArabicName] = useState('');
  const [newEnglishName, setNewEnglishName] = useState('');
  const [newBrand, setNewBrand] = useState('Samsung');
  const [newCategory, setNewCategory] = useState<Exclude<CategoryId, 'special-offers'>>('phones');
  const [newPrice, setNewPrice] = useState('1950');
  const [newShortSpec, setNewShortSpec] = useState('');
  const [productAdded, setProductAdded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraftConfig(storeConfig);
      setConfigSaved(false);
    }
  }, [isOpen, storeConfig]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveIdentity = (e: FormEvent) => {
    e.preventDefault();
    onSaveStoreConfig({
      ...draftConfig,
      freeShippingThreshold: Math.max(0, Number(draftConfig.freeShippingThreshold) || 0),
      shippingFee: Math.max(0, Number(draftConfig.shippingFee) || 0),
    });
    setConfigSaved(true);
    window.setTimeout(() => setConfigSaved(false), 1800);
  };

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newArabicName.trim()) return;
    const parsedPrice = Math.max(10, Number(newPrice) || 100);
    const catObj = categories.find((c) => c.id === newCategory);

    const created: StoreProduct = {
      id: `custom-${Date.now()}`,
      brand: newBrand.trim() || storeConfig.storeName,
      brandGroup: newCategory === 'phones' ? newBrand.trim() || 'Other' : undefined,
      name: newEnglishName.trim() || newArabicName.trim(),
      arabicName: newArabicName.trim(),
      category: newCategory,
      subcategory: 'general',
      categoryLabel: `${catObj?.label ?? newCategory} · ${newBrand.trim() || 'عام'}`,
      basePrice: parsedPrice,
      image: catObj?.thumbnail ?? '/src/assets/images/cat_phone_champagne_pro_1797277517058.jpg',
      imageAlt: newArabicName.trim(),
      shortSpec: newShortSpec.trim() || 'ضمان المتجر الرسمي · منتج مضاف من لوحة الإدارة',
      specTags: ['جديد'],
      description: newShortSpec.trim() || 'منتج أصلي بضمان المتجر متاح للشحن الفوري.',
      availability: 'متوفر للشحن الفوري',
      warranty: 'ضمان ١٢ شهراً',
      featuredRank: products.length + 1,
      isNewArrival: true,
      storageOptions: [{ id: 'standard', label: 'الإصدار القياسي', priceDelta: 0 }],
      colorOptions: [{ id: 'charcoal', name: 'فحمي', hex: '#202020' }],
    };

    onAddProduct(created);
    setNewArabicName('');
    setNewEnglishName('');
    setNewShortSpec('');
    setProductAdded(true);
    window.setTimeout(() => setProductAdded(false), 1800);
  };

  const enabledCount = categories.filter((c) => c.enabled).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-[#202020]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-white text-[#202020] rounded-2xl border border-[#E5E0D5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#E5E0D5] bg-[#202020] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C5A46D] text-[#202020] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="admin-modal-title" className="font-display text-base sm:text-lg font-extrabold">
                لوحة تحكم المتجر (الإدارة)
              </h2>
              <p className="text-xs text-[#D8D4CC]">
                تعديل الأقسام الظاهرة للعملاء، هوية المتجر، والمنتجات والأسعار
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق لوحة التحكم"
            className="w-10 h-10 rounded-lg border border-white/20 hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-4 sm:px-6 py-3 border-b border-[#E5E0D5] bg-[#F8F6F1] flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === 'categories'
                  ? 'bg-[#202020] text-[#C5A46D]'
                  : 'bg-white border border-[#E5E0D5] text-[#202020]'
              }`}
            >
              الأقسام ({enabledCount}/{categories.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('identity')}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === 'identity'
                  ? 'bg-[#202020] text-[#C5A46D]'
                  : 'bg-white border border-[#E5E0D5] text-[#202020]'
              }`}
            >
              هوية المتجر والشحن
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#202020] text-[#C5A46D]'
                  : 'bg-white border border-[#E5E0D5] text-[#202020]'
              }`}
            >
              المنتجات والأسعار ({products.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] text-xs font-medium text-[#6B6A66] hover:text-[#202020] whitespace-nowrap cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>استعادة الافتراضي</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeTab === 'categories' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] text-xs sm:text-sm text-[#6B6A66]">
                يمكنك تفعيل أو إخفاء أي قسم؛ الأقسام المخفية تختفي فوراً من شريط الأقسام العلوي ومن واجهة المتجر للعملاء.
              </div>

              <ul className="divide-y divide-[#E5E0D5] border border-[#E5E0D5] rounded-2xl overflow-hidden">
                {categories.map((cat) => (
                  <li
                    key={cat.id}
                    className="p-3.5 sm:p-4 flex items-center justify-between gap-4 bg-white"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm sm:text-base font-bold text-[#202020]">
                        {cat.label}
                      </p>
                      <p className="text-xs text-[#6B6A66] truncate mt-0.5">{cat.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        cat.enabled
                          ? 'bg-[#202020] text-[#C5A46D]'
                          : 'bg-[#F8F6F1] border border-[#E5E0D5] text-[#73726E]'
                      }`}
                    >
                      {cat.enabled ? (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>ظاهر بالمتجر</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>مخفي</span>
                        </>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'identity' && (
            <form onSubmit={handleSaveIdentity} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="adm-store-en" className="block text-xs font-bold text-[#202020]">
                    اسم المتجر (إنجليزي)
                  </label>
                  <input
                    id="adm-store-en"
                    type="text"
                    value={draftConfig.storeName}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, storeName: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="adm-store-ar" className="block text-xs font-bold text-[#202020]">
                    اسم المتجر (عربي)
                  </label>
                  <input
                    id="adm-store-ar"
                    type="text"
                    value={draftConfig.storeArabicName}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, storeArabicName: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="adm-tagline" className="block text-xs font-bold text-[#202020]">
                  الوصف التعريفي المختصر
                </label>
                <input
                  id="adm-tagline"
                  type="text"
                  value={draftConfig.tagline}
                  onChange={(e) => setDraftConfig({ ...draftConfig, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="adm-wa" className="block text-xs font-bold text-[#202020]">
                    رقم واتساب المتجر (دولي بدون +)
                  </label>
                  <input
                    id="adm-wa"
                    type="text"
                    dir="ltr"
                    value={draftConfig.whatsappNumber}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm font-mono text-right focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="adm-free-ship" className="block text-xs font-bold text-[#202020]">
                    حد الشحن المجاني ({draftConfig.currencyLabel})
                  </label>
                  <input
                    id="adm-free-ship"
                    type="number"
                    min="0"
                    value={draftConfig.freeShippingThreshold}
                    onChange={(e) =>
                      setDraftConfig({
                        ...draftConfig,
                        freeShippingThreshold: Number(e.target.value),
                      })
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm font-mono focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="adm-ship-fee" className="block text-xs font-bold text-[#202020]">
                    رسوم التوصيل ({draftConfig.currencyLabel})
                  </label>
                  <input
                    id="adm-ship-fee"
                    type="number"
                    min="0"
                    value={draftConfig.shippingFee}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, shippingFee: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] text-sm font-mono focus:bg-white focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm font-semibold cursor-pointer"
              >
                {configSaved ? (
                  <>
                    <Check className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>تم حفظ الإعدادات</span>
                  </>
                ) : (
                  <>
                    <Settings className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>حفظ إعدادات المتجر</span>
                  </>
                )}
              </button>
            </form>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6">
              {/* Quick Add Product Form */}
              <form
                onSubmit={handleCreateProduct}
                className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5] space-y-3"
              >
                <p className="font-display text-sm font-bold text-[#202020] flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#8E6F3E]" aria-hidden="true" />
                  <span>إضافة منتج جديد للكتالوج</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newArabicName}
                    onChange={(e) => setNewArabicName(e.target.value)}
                    placeholder="اسم المنتج بالعربية *"
                    className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm"
                  />
                  <input
                    type="text"
                    value={newEnglishName}
                    onChange={(e) => setNewEnglishName(e.target.value)}
                    placeholder="الاسم بالإنجليزية (اختياري)"
                    className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm"
                  />
                  <input
                    type="text"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    placeholder="الماركة (مثال: Samsung)"
                    className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as Exclude<CategoryId, 'special-offers'>)
                      }
                      aria-label="قسم المنتج الجديد"
                      className="px-2.5 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm"
                    >
                      {categories
                        .filter((c) => !c.isSpecialOffers && c.id !== 'special-offers')
                        .map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                    </select>
                    <input
                      type="number"
                      min="10"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder={`السعر (${storeConfig.currencyLabel})`}
                      className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={newShortSpec}
                    onChange={(e) => setNewShortSpec(e.target.value)}
                    placeholder="مواصفات مختصرة (مثال: شاشة 6.7 · 256 جيجا)"
                    className="flex-1 px-3 py-2 min-h-[40px] rounded-lg border border-[#E5E0D5] bg-white text-xs sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 min-h-[40px] rounded-lg bg-[#202020] text-white text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {productAdded ? 'تمت الإضافة!' : 'إضافة المنتج'}
                  </button>
                </div>
              </form>

              {/* Existing Products Price Editor */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#6B6A66]">
                  تعديل سريع لأسعار المنتجات ({storeConfig.currencyLabel})
                </p>
                <div className="border border-[#E5E0D5] rounded-2xl divide-y divide-[#E5E0D5] max-h-72 overflow-y-auto">
                  {products.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 flex items-center justify-between gap-3 bg-white text-xs sm:text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#202020] truncate">{p.arabicName}</p>
                        <p className="text-[11px] text-[#73726E] truncate">{p.categoryLabel}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <input
                          type="number"
                          min="1"
                          value={p.basePrice}
                          onChange={(e) => {
                            const val = Math.max(1, Number(e.target.value) || 1);
                            onUpdateProductPrice(p.id, val);
                          }}
                          aria-label={`سعر ${p.arabicName}`}
                          className="w-24 px-2.5 py-1.5 rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] font-mono text-xs text-left"
                        />
                        <span className="text-xs text-[#6B6A66]">{storeConfig.currencyLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
