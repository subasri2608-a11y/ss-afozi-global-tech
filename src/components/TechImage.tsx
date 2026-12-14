import React, { useState } from 'react';
import { Cpu } from 'lucide-react';

interface TechImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Resilient image component enforcing Zero-Broken-Image Policy with a navy/gold fallback.
 */
export const TechImage: React.FC<TechImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'SS AFOZI GLOBAL TECH',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#061638] via-[#0B2252] to-[#101B35] flex flex-col items-center justify-center p-6 text-center border border-[#E8B52F]/25"
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#E8B52F]/15 border border-[#E8B52F]/40 flex items-center justify-center mb-3">
          <Cpu className="w-6 h-6 text-[#E8B52F]" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-medium text-white tracking-wide">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
