import { Smartphone } from 'lucide-react';
import { useState } from 'react';
import { CustomProductIllustration } from './CustomProductIllustration';

interface ProductImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  illustrationId?: string;
  className?: string;
  darkFallback?: boolean;
}

export function ProductImage({
  src,
  alt,
  fallbackTitle,
  illustrationId,
  className = 'w-full h-full object-cover',
  darkFallback = false,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (illustrationId && !src) {
    return <CustomProductIllustration illustrationId={illustrationId} title={fallbackTitle} />;
  }

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center ${
          darkFallback
            ? 'bg-[var(--store-hero-bg)] text-[var(--store-hero-text)]'
            : 'bg-[var(--store-bg)] text-[var(--store-ink)]'
        }`}
      >
        <Smartphone className="w-10 h-10 text-[var(--store-accent)]" aria-hidden="true" />
        <span className="text-sm font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
