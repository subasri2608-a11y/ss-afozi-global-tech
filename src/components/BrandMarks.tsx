import React, { useState } from 'react';

export const ORIGINAL_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-14_at_5.50.52_PM_bf9a2b4e.jpeg';

export const PHOENIX_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-14_at_5.51.10_PM_0d84ce47.jpeg';

interface LogoPanelProps {
  className?: string;
  imgClassName?: string;
  variant?: 'panel' | 'flush';
}

/**
 * Displays the user's original uploaded Golden Phoenix emblem and
 * SS AFOZI GLOBAL TECH logo without distortion or cropping inside a matching deep navy panel.
 */
export const OriginalCompanyLogo: React.FC<LogoPanelProps> = ({
  className = '',
  imgClassName = 'h-9 w-auto object-contain',
  variant = 'panel',
}) => {
  const [wordmarkError, setWordmarkError] = useState(false);
  const [phoenixError, setPhoenixError] = useState(false);

  if (wordmarkError && phoenixError) {
    return (
      <div className={`inline-flex items-center gap-2.5 ${className}`}>
        <SSMonogram className="w-9 h-9 shrink-0" />
        <span className="font-display text-sm font-bold tracking-tight text-white whitespace-nowrap">
          SS AFOZI GLOBAL TECH
        </span>
      </div>
    );
  }

  const wrapperClasses =
    variant === 'flush'
      ? `inline-flex items-center gap-2.5 overflow-hidden ${className}`
      : `inline-flex items-center gap-2 bg-[#001038] border border-[#E8B52F]/40 rounded-xl overflow-hidden ${className}`;

  return (
    <div className={wrapperClasses}>
      {!phoenixError && (
        <img
          src={PHOENIX_LOGO_SRC}
          alt="SS AFOZI GLOBAL TECH Golden Phoenix Emblem"
          referrerPolicy="no-referrer"
          onError={() => setPhoenixError(true)}
          className={`${imgClassName} shrink-0`}
        />
      )}
      {!wordmarkError && (
        <img
          src={ORIGINAL_LOGO_SRC}
          alt="SS AFOZI GLOBAL TECH Official Logo"
          referrerPolicy="no-referrer"
          onError={() => setWordmarkError(true)}
          className={imgClassName}
        />
      )}
    </div>
  );
};

interface MonogramProps {
  className?: string;
}

/**
 * Geometric SS Monogram on Deep Navy (#061638) crest with Metallic Gold (#E8B52F).
 */
export const SSMonogram: React.FC<MonogramProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="SS AFOZI GLOBAL TECH Monogram"
    >
      <rect width="64" height="64" rx="14" fill="#061638" />
      <rect
        x="3.5"
        y="3.5"
        width="57"
        height="57"
        rx="11"
        stroke="#E8B52F"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M27.5 21.5C27.5 18.7 25.1 17 21.8 17C18.3 17 16 19 16 21.7C16 24.4 18.2 25.7 21.9 26.6L24.2 27.2C27 27.9 28.6 29.4 28.6 32.1C28.6 35.4 25.8 37.5 21.7 37.5C17.8 37.5 15.2 35.5 15 32.3"
        stroke="#E8B52F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M48.5 31.5C48.5 28.7 46.1 27 42.8 27C39.3 27 37 29 37 31.7C37 34.4 39.2 35.7 42.9 36.6L45.2 37.2C48 37.9 49.6 39.4 49.6 42.1C49.6 45.4 46.8 47.5 42.7 47.5C38.8 47.5 36.2 45.5 36 42.3"
        stroke="#E8B52F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M29.5 42.5L35 21.5"
        stroke="#E8B52F"
        strokeOpacity="0.75"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Golden Phoenix Emblem rendered cleanly on a Deep Navy (#061638) architectural crest.
 */
export const GoldenPhoenixEmblem: React.FC<MonogramProps> = ({ className = 'w-20 h-20' }) => {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="SS AFOZI GLOBAL TECH Golden Phoenix Emblem"
    >
      <defs>
        <linearGradient id="phoenixGold" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5D36C" />
          <stop offset="50%" stopColor="#E8B52F" />
          <stop offset="100%" stopColor="#C89316" />
        </linearGradient>
      </defs>

      {/* Navy Crest Backdrop */}
      <rect width="160" height="160" rx="24" fill="#061638" />
      <rect
        x="8"
        y="8"
        width="144"
        height="144"
        rx="18"
        stroke="#E8B52F"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />

      {/* Subtle Orbital Ring */}
      <circle
        cx="80"
        cy="82"
        r="54"
        stroke="#E8B52F"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Crown / Rising Crest */}
      <path
        d="M80 24L84.5 36L80 42L75.5 36L80 24Z"
        fill="url(#phoenixGold)"
      />
      <path
        d="M68 32L74.5 40L72 46L65 39L68 32Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.85"
      />
      <path
        d="M92 32L85.5 40L88 46L95 39L92 32Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.85"
      />

      {/* Head & Central Spine */}
      <path
        d="M80 45C84 45 87 48.5 87 52.5C87 56.2 84.4 59 83.5 62L80 96L76.5 62C75.6 59 73 56.2 73 52.5C73 48.5 76 45 80 45Z"
        fill="url(#phoenixGold)"
      />

      {/* Left Wing Layers */}
      <path
        d="M73 66C57 62 41 53 28 40C35 54 47 66 66 74L73 66Z"
        fill="url(#phoenixGold)"
      />
      <path
        d="M74 75C58 74 42 68 29 58C38 71 52 80 71 84L74 75Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.9"
      />
      <path
        d="M75 84C62 85 48 82 36 75C46 86 58 92 74 93L75 84Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.78"
      />

      {/* Right Wing Layers */}
      <path
        d="M87 66C103 62 119 53 132 40C125 54 113 66 94 74L87 66Z"
        fill="url(#phoenixGold)"
      />
      <path
        d="M86 75C102 74 118 68 131 58C122 71 108 80 89 84L86 75Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.9"
      />
      <path
        d="M85 84C98 85 112 82 124 75C114 86 102 92 86 93L85 84Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.78"
      />

      {/* Tail Plumage */}
      <path
        d="M80 98L85 128L80 137L75 128L80 98Z"
        fill="url(#phoenixGold)"
      />
      <path
        d="M74 96L64 123L68 128L76 104L74 96Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.82"
      />
      <path
        d="M86 96L96 123L92 128L84 104L86 96Z"
        fill="url(#phoenixGold)"
        fillOpacity="0.82"
      />

      {/* Precision Circuit Nodes */}
      <circle cx="28" cy="40" r="2.2" fill="#E8B52F" />
      <circle cx="132" cy="40" r="2.2" fill="#E8B52F" />
      <circle cx="80" cy="137" r="2.2" fill="#E8B52F" />
    </svg>
  );
};
