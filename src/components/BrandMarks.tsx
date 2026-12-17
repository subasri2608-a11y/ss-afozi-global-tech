import React, { useState } from 'react';

const BASE = import.meta.env.BASE_URL || '/';

export const PHOENIX_LOGO_SRC = `${BASE}assets/aistudio/WhatsApp_Image_2026-12-14_at_5.51.10_PM_0d84ce47.jpeg`;
export const WORDMARK_LOGO_SRC = `${BASE}assets/aistudio/WhatsApp_Image_2026-12-14_at_5.50.52_PM_bf9a2b4e.jpeg`;

interface PhoenixImageProps {
  className?: string;
  alt?: string;
}

export const PhoenixImage: React.FC<PhoenixImageProps> = ({
  className = 'w-9 h-9 object-contain',
  alt = 'SS AFOZI Global Tech Phoenix Logo',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        aria-label={alt}
        className={`inline-flex items-center justify-center rounded-lg bg-[#0A1233] text-[#F2B705] font-extrabold text-xs tracking-tight ${className}`}
      >
        SS
      </span>
    );
  }

  return (
    <img
      src={PHOENIX_LOGO_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface NavbarLogoProps {
  textClassName?: string;
}

export const NavbarLogo: React.FC<NavbarLogoProps> = ({
  textClassName = 'text-[#0A1233] dark:text-white',
}) => {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <span className="inline-flex items-center justify-center p-1 rounded-xl bg-[#0A1233] border border-[#F2B705]/45 shrink-0 overflow-hidden">
        <PhoenixImage className="h-8 w-8 sm:h-9 sm:w-9 object-contain rounded-lg" />
      </span>
      <span
        className={`font-display text-sm sm:text-base font-extrabold tracking-tight whitespace-nowrap ${textClassName}`}
      >
        SS AFOZI Global Tech
      </span>
    </span>
  );
};

export const HeroPhoenixDisplay: React.FC = () => {
  const [wordmarkError, setWordmarkError] = useState(false);

  return (
    <div className="bg-[#0A1233] rounded-xl border border-[#F2B705]/35 p-5 sm:p-6 flex flex-col items-center text-center">
      <PhoenixImage
        className="h-28 sm:h-36 w-auto object-contain mb-3"
        alt="SS AFOZI Global Tech Golden Phoenix Emblem"
      />
      {!wordmarkError ? (
        <img
          src={WORDMARK_LOGO_SRC}
          alt="SS AFOZI Global Tech"
          referrerPolicy="no-referrer"
          onError={() => setWordmarkError(true)}
          className="h-8 sm:h-10 w-auto object-contain"
        />
      ) : (
        <p className="font-display text-lg font-extrabold text-white tracking-tight">
          SS AFOZI Global Tech
        </p>
      )}
    </div>
  );
};
