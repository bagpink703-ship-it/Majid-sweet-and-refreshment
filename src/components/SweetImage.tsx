import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SweetImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  priority?: boolean;
}

export function SweetImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  priority = false,
}: SweetImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#4B1E78]/10 via-[#FFF8E7] to-[#FFD60A]/15 text-[#4B1E78] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-[#4B1E78]/10 flex items-center justify-center mb-3">
          <Utensils className="w-5 h-5 text-[#4B1E78]" aria-hidden="true" />
        </div>
        <span className="font-display text-xl font-semibold text-[#26113D]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
