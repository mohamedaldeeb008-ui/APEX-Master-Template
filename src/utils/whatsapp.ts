import { DEFAULT_STORE_CONFIG } from '../data/products';
import {
  CartItem,
  ColorVariant,
  CustomerCheckoutInfo,
  StorageVariant,
  StoreIdentityConfig,
  StoreProduct,
} from '../types/store';

export function formatPrice(amount: number, currencyLabel = DEFAULT_STORE_CONFIG.currencyLabel): string {
  return `${amount.toLocaleString('en-US')} ${currencyLabel}`;
}

export function buildSingleProductWhatsAppUrl(
  product: StoreProduct,
  storage?: StorageVariant,
  color?: ColorVariant,
  overridePrice?: number,
  storeConfig: StoreIdentityConfig = DEFAULT_STORE_CONFIG
): string {
  const chosenStorage = storage ?? product.storageOptions[0];
  const chosenColor = color ?? product.colorOptions[0];
  const finalPrice = overridePrice ?? product.basePrice + chosenStorage.priceDelta;

  const message = [
    `مرحباً فريق ${storeConfig.storeName} (${storeConfig.storeArabicName})،`,
    'أرغب في الاستفسار وطلب هذا المنتج:',
    `• المنتج: ${product.arabicName} (${product.name})`,
    `• الخيار: ${chosenStorage.label}`,
    `• اللون: ${chosenColor.name}`,
    `• السعر: ${formatPrice(finalPrice, storeConfig.currencyLabel)}`,
    'هل المنتج متوفر للتوصيل؟',
  ].join('\n');

  return `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCartCheckoutMessage(
  items: CartItem[],
  customer: CustomerCheckoutInfo,
  subtotal: number,
  shippingFee: number,
  total: number,
  storeConfig: StoreIdentityConfig = DEFAULT_STORE_CONFIG
): string {
  const lines: string[] = [
    `طلب جديد من متجر ${storeConfig.storeName} | ${storeConfig.storeArabicName}`,
    '────────────────────────',
    'المنتجات المختارة:',
  ];

  items.forEach((item, index) => {
    const lineTotal = item.unitPrice * item.quantity;
    const discountNote = item.originalUnitPrice ? ' (سعر العرض)' : '';
    lines.push(
      `${index + 1}. ${item.arabicName} (${item.name})${discountNote}`,
      `   الخيار: ${item.storageLabel} · اللون: ${item.colorName}`,
      `   الكمية: ${item.quantity} × ${formatPrice(item.unitPrice, storeConfig.currencyLabel)} = ${formatPrice(lineTotal, storeConfig.currencyLabel)}`
    );
  });

  lines.push(
    '────────────────────────',
    `المجموع الفرعي: ${formatPrice(subtotal, storeConfig.currencyLabel)}`,
    `الشحن: ${shippingFee === 0 ? 'مجاني' : formatPrice(shippingFee, storeConfig.currencyLabel)}`,
    `الإجمالي النهائي: ${formatPrice(total, storeConfig.currencyLabel)}`,
    '────────────────────────',
    'بيانات العميل والتوصيل:',
    `• الاسم: ${customer.fullName.trim()}`,
    `• الجوال: ${customer.phone.trim()}`,
    `• المدينة / العنوان: ${customer.city.trim()} — ${customer.address.trim()}`
  );

  if (customer.notes.trim()) {
    lines.push(`• ملاحظات: ${customer.notes.trim()}`);
  }

  lines.push('يرجى تأكيد الطلب وموعد التوصيل، شكراً لكم.');

  return lines.join('\n');
}

export function buildCartCheckoutWhatsAppUrl(
  formattedMessage: string,
  whatsappNumber = DEFAULT_STORE_CONFIG.whatsappNumber
): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`;
}

export function buildGeneralSupportWhatsAppUrl(
  storeConfig: StoreIdentityConfig = DEFAULT_STORE_CONFIG
): string {
  const message = `مرحباً فريق ${storeConfig.storeName} (${storeConfig.storeArabicName})، أحتاج مساعدة في اختيار المنتج الأنسب لي.`;
  return `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductRequestWhatsAppUrl(
  productName: string,
  contactNumber: string,
  notes: string,
  storeConfig: StoreIdentityConfig = DEFAULT_STORE_CONFIG
): string {
  const lines = [
    `طلب توفير منتج غير متوفر — ${storeConfig.storeName} (${storeConfig.storeArabicName})`,
    `• المنتج المطلوب: ${productName.trim()}`,
    `• رقم التواصل: ${contactNumber.trim()}`,
  ];
  if (notes.trim()) {
    lines.push(`• ملاحظات إضافية: ${notes.trim()}`);
  }
  return `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
