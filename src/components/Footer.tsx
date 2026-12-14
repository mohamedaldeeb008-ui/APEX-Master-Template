import { Settings } from 'lucide-react';
import { ApexAttributionConfig } from '../config/apexAttribution';
import { CategoryId, StoreCategoryConfig, StoreIdentityConfig } from '../types/store';
import { buildGeneralSupportWhatsAppUrl } from '../utils/whatsapp';
import { ApexAttribution } from './ApexAttribution';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  storeConfig: StoreIdentityConfig;
  categories: StoreCategoryConfig[];
  apexConfig?: Partial<ApexAttributionConfig>;
  onSelectCategoryPage: (category: CategoryId) => void;
  onOpenProductRequest: () => void;
  onOpenAdmin: () => void;
}

export function Footer({
  storeConfig,
  categories,
  apexConfig,
  onSelectCategoryPage,
  onOpenProductRequest,
  onOpenAdmin,
}: FooterProps) {
  const visibleCategories = categories.filter((c) => c.enabled);

  return (
    <footer
      id="contact"
      className="bg-[var(--store-hero-bg)] text-[var(--store-hero-text)] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-display text-xl font-extrabold text-[var(--store-hero-text)] block">
              {storeConfig.storeName} ·{' '}
              <span className="text-[var(--store-accent)]">{storeConfig.storeArabicName}</span>
            </span>
            <p className="text-sm text-[var(--store-hero-muted)] leading-relaxed max-w-md">
              {storeConfig.tagline}. منتجات أصلية بضمان موثوق، أسعار محدثة بعملة المتجر (
              {storeConfig.currencyLabel})، وخدمة توصيل سريعة لجميع المدن.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onOpenProductRequest}
                className="px-4 py-2 min-h-[40px] rounded-lg border border-[var(--store-accent)]/60 text-[var(--store-hero-text)] hover:bg-[var(--store-accent)] hover:text-[var(--store-ink)] text-xs font-semibold transition-colors cursor-pointer"
              >
                اطلب منتجاً غير متوفر
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-white/10 hover:bg-white/15 text-[var(--store-hero-muted)] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5 text-[var(--store-accent)]" aria-hidden="true" />
                <span>لوحة الإدارة</span>
              </button>
            </div>
          </div>

          {/* Enabled Categories */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-[var(--store-accent)]">
              أقسام المتجر
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[var(--store-hero-muted)]">
              {visibleCategories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryPage(category.id)}
                    className="hover:text-[var(--store-accent)] transition-colors text-right cursor-pointer"
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-[var(--store-accent)]">
              تواصل معنا مباشرة
            </h3>
            <p className="text-sm text-[var(--store-hero-muted)]">{storeConfig.workingHours}</p>
            <p className="text-sm font-mono tabular-nums text-[var(--store-hero-text)]" dir="ltr">
              +{storeConfig.whatsappNumber}
            </p>
            <div className="pt-1">
              <a
                href={buildGeneralSupportWhatsAppUrl(storeConfig)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[var(--store-accent)] hover:bg-[var(--store-accent-hover)] text-[var(--store-ink)] text-sm font-bold transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>تحدث معنا عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A5A29B]">
          <p>
            © 2026 {storeConfig.storeName} ({storeConfig.storeArabicName}). جميع الحقوق محفوظة.
          </p>
          <p>{storeConfig.demoNoteText}</p>
        </div>

        <ApexAttribution config={apexConfig} />
      </div>
    </footer>
  );
}
