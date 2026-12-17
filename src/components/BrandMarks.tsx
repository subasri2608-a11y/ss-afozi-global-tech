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
  textClassName = 'text-white',
}) => {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <span className="inline-flex items-center justify-center p-1 rounded-xl bg-[#0A1233] border border-[#F2B705]/45 shrink-0 overflow-hidden">
        <PhoenixImage className="h-7 w-7 sm:h-9 sm:w-9 object-contain rounded-lg" />
      </span>
      <span
        className={`font-display text-[13px] sm:text-base font-extrabold tracking-tight whitespace-nowrap ${textClassName}`}
      >
        SS AFOZI Global Tech
      </span>
    </span>
  );
};

export const HeroPhoenixDisplay: React.FC = () => {
  const [wordmarkError, setWordmarkError] = useState(false);

  return (
    <div className="relative w-full rounded-2xl bg-[#0A1233] border border-[#F2B705]/30 p-8 sm:p-10 lg:p-12 flex flex-col items-center justify-center text-center overflow-hidden shadow-lg">
      {/* Soft Gold Glow Behind Phoenix Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-88 sm:h-88 rounded-full opacity-80 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(242,183,5,0.28) 0%, rgba(242,183,5,0.08) 45%, transparent 72%)',
        }}
      />

      {/* Subtle Corner Circuit Hairlines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
      >
        <path d="M0 36H44L60 20H110" stroke="#F2B705" strokeWidth="1" />
        <path d="M320 284H276L260 300H210" stroke="#F2B705" strokeWidth="1" />
        <circle cx="110" cy="20" r="2.5" fill="#F2B705" />
        <circle cx="210" cy="300" r="2.5" fill="#F2B705" />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        <PhoenixImage
          className="h-40 sm:h-52 w-auto object-contain mb-5 rounded-xl"
          alt="SS AFOZI Global Tech Golden Phoenix Emblem"
        />

        {!wordmarkError ? (
          <img
            src={WORDMARK_LOGO_SRC}
            alt="SS AFOZI Global Tech"
            referrerPolicy="no-referrer"
            onError={() => setWordmarkError(true)}
            className="h-9 sm:h-11 w-auto object-contain"
          />
        ) : (
          <p className="font-display text-xl font-extrabold text-white tracking-tight">
            SS AFOZI Global Tech
          </p>
        )}
      </div>
    </div>
  );
};
