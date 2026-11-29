import React, { useState } from 'react';
import { UtensilsCrossed, ExternalLink } from 'lucide-react';
import { Locale } from '../types/restaurant';

interface ResilientImageProps {
  src: string;
  alt: string;
  sourceUrl?: string;
  locale: Locale;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  sourceUrl,
  locale,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#F4EADC] text-[#5C4E4A] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#C81414]/60" aria-hidden="true" />
        <p className="text-xs font-medium text-[#241B19] line-clamp-2">
          {fallbackLabel || alt}
        </p>
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#C81414] hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            <span>{locale === 'ar' ? 'مرجع الصورة' : 'View source'}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4EADC] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
};
