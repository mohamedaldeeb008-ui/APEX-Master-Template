import { Phone } from 'lucide-react';
import {
  APEX_ATTRIBUTION_CONFIG,
  ApexAttributionConfig,
} from '../config/apexAttribution';

interface ApexAttributionProps {
  config?: Partial<ApexAttributionConfig>;
}

export function ApexAttribution({ config }: ApexAttributionProps) {
  const resolved: ApexAttributionConfig = {
    ...APEX_ATTRIBUTION_CONFIG,
    ...config,
  };

  if (!resolved.enabled) return null;

  const hasWebsite = Boolean(resolved.websiteUrl && resolved.websiteUrl.trim().length > 0);
  const normalizedUrl = hasWebsite ? resolved.websiteUrl!.trim() : undefined;

  return (
    <div
      aria-label="APEX Brand Attribution"
      className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] sm:text-xs text-[#A5A29B]"
    >
      {/* Left/Start Group: Small APEX Monogram + Attribution Text */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
        <span
          className="w-6 h-6 rounded-md bg-white/[0.04] border border-[#C5A46D]/40 flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-3.5 h-3.5"
            aria-hidden="true"
          >
            <path
              d="M12 3.5L4.5 19.5H8.2L12 11.2L15.8 19.5H19.5L12 3.5Z"
              stroke="#C5A46D"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M9.2 15.8H14.8"
              stroke="#C5A46D"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <span dir="ltr" className="inline-flex items-center gap-1 tracking-wide text-[#B7B3AA]">
          <span>{resolved.attributionPrefix}</span>
          {normalizedUrl ? (
            <a
              href={normalizedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-[#C5A46D] hover:text-[#DFC28D] underline decoration-[#C5A46D]/40 hover:decoration-[#DFC28D] underline-offset-4 transition-colors"
            >
              {resolved.brandName}
            </a>
          ) : (
            <span className="font-display font-bold text-[#C5A46D]">
              {resolved.brandName}
            </span>
          )}
        </span>
      </div>

      {/* Right/End Group: Tagline & Clickable Contact Number */}
      <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1">
        <span className="text-[#C8C4BC] font-medium">{resolved.tagline}</span>
        <span className="text-white/20 hidden sm:inline" aria-hidden="true">
          ·
        </span>
        <a
          href={`tel:${resolved.contactNumber}`}
          dir="ltr"
          aria-label={`اتصل بـ ${resolved.brandName} على ${resolved.contactNumber}`}
          className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#C5A46D] hover:text-[#DFC28D] transition-colors py-0.5"
        >
          <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>{resolved.contactNumber}</span>
        </a>
      </div>
    </div>
  );
}
