import { CheckCircle2, FilePlus2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { ProductRequestItem, StoreIdentityConfig } from '../types/store';
import { buildProductRequestWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductRequestModalProps {
  isOpen: boolean;
  storeConfig: StoreIdentityConfig;
  requests: ProductRequestItem[];
  onSubmitRequest: (productName: string, contactNumber: string, notes: string) => void;
  onClose: () => void;
}

export function ProductRequestModal({
  isOpen,
  storeConfig,
  requests,
  onSubmitRequest,
  onClose,
}: ProductRequestModalProps) {
  const [productName, setProductName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    productName: string;
    contactNumber: string;
    notes: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setSubmittedRecord(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) {
      setError('يرجى كتابة اسم المنتج أو المواصفات المطلوبة.');
      return;
    }
    if (!contactNumber.trim() || contactNumber.trim().length < 7) {
      setError('يرجى إدخال رقم هاتف للتواصل.');
      return;
    }

    onSubmitRequest(productName.trim(), contactNumber.trim(), notes.trim());
    setSubmittedRecord({
      productName: productName.trim(),
      contactNumber: contactNumber.trim(),
      notes: notes.trim(),
    });
    setProductName('');
    setContactNumber('');
    setNotes('');
    setError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#202020]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white text-[#202020] rounded-2xl border border-[#E5E0D5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#E5E0D5] bg-[#F8F6F1] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#202020] text-[#C5A46D] flex items-center justify-center shrink-0">
              <FilePlus2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="request-modal-title" className="font-display text-base sm:text-lg font-extrabold">
                طلب توفير منتج غير متوفر
              </h2>
              <p className="text-xs text-[#6B6A66]">
                أخبرنا بالجهاز الذي تبحث عنه وسنوفره لك في أقرب وقت
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة الطلب"
            className="w-10 h-10 rounded-lg border border-[#E5E0D5] bg-white hover:border-[#202020] flex items-center justify-center text-[#202020] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {submittedRecord ? (
            <div className="p-5 rounded-2xl bg-[#F8F6F1] border border-[#C5A46D]/60 space-y-4 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#202020] text-[#C5A46D] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-extrabold text-[#202020]">
                  تم تسجيل طلبك بنجاح
                </h3>
                <p className="text-sm text-[#6B6A66]">
                  تم حفظ طلب «{submittedRecord.productName}». يمكنك أيضاً إرساله مباشرة عبر واتساب لتسريع المتابعة.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  href={buildProductRequestWhatsAppUrl(
                    submittedRecord.productName,
                    submittedRecord.contactNumber,
                    submittedRecord.notes,
                    storeConfig
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm font-semibold"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#C5A46D]" />
                  <span>إرسال الطلب عبر واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] text-sm font-semibold text-[#202020] cursor-pointer"
                >
                  طلب منتج آخر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="req-product-name" className="block text-xs font-bold text-[#202020]">
                  اسم المنتج والموديل المطلوب *
                </label>
                <input
                  id="req-product-name"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="مثال: iPad Pro M4 13 inch أو سماعة Sony XM5"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] focus:bg-white focus:border-[#C5A46D] focus:outline-none text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="req-contact" className="block text-xs font-bold text-[#202020]">
                  رقم الهاتف للتواصل *
                </label>
                <input
                  id="req-contact"
                  type="tel"
                  dir="ltr"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder={storeConfig.phonePlaceholder || '091XXXXXXX'}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] focus:bg-white focus:border-[#C5A46D] focus:outline-none text-sm font-mono text-right"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="req-notes" className="block text-xs font-bold text-[#202020]">
                  ملاحظات إضافية (السعة، اللون، الميزانية...)
                </label>
                <textarea
                  id="req-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="اكتب أي تفاصيل تساعدنا في توفير النسخة المطابقة..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] focus:bg-white focus:border-[#C5A46D] focus:outline-none text-sm resize-none"
                />
              </div>

              {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

              <button
                type="submit"
                className="w-full px-5 py-3 min-h-[44px] rounded-lg bg-[#202020] hover:bg-[#353535] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                إرسال طلب التوفير
              </button>
            </form>
          )}

          {requests.length > 0 && (
            <div className="pt-4 border-t border-[#E5E0D5] space-y-2.5">
              <p className="text-xs font-bold text-[#6B6A66]">
                آخر الطلبات المسجلة ({requests.length})
              </p>
              <ul className="space-y-2 max-h-36 overflow-y-auto">
                {requests.slice(0, 4).map((req) => (
                  <li
                    key={req.id}
                    className="p-2.5 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-[#202020] truncate">{req.productName}</p>
                      {req.notes && (
                        <p className="text-[#6B6A66] truncate mt-0.5">{req.notes}</p>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-[#8E6F3E] shrink-0" dir="ltr">
                      {req.contactNumber}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
