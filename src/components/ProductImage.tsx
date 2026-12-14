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
            ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950/40 text-zinc-200'
            : 'bg-gradient-to-br from-zinc-100 via-zinc-50 to-blue-50 text-zinc-700'
        }`}
      >
        <Smartphone className="w-10 h-10 text-blue-600" aria-hidden="true" />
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
