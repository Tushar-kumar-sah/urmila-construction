import React from 'react';

/**
 * BrandLogo faithfully recreates the circular "UC" swoosh emblem,
 * serif wordmark ("URMILA CONSTRUCTIONS"), and framed tagline
 * ("Believe in Quality & Consistency") from the company letterhead.
 */
export function UCEmblem({ className = 'w-12 h-12', variant = 'light' }) {
  const strokeMain = variant === 'light' ? '#FFFFFF' : '#1E1A18';
  const strokeAccent = variant === 'light' ? '#DFB678' : '#6B2D2B';
  const letterFill = variant === 'light' ? '#FFFFFF' : '#1E1A18';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer dynamic swoosh crescent matching the UC letterhead emblem */}
      <path
        d="M92 27C81 17 65 13 49 17C26 23 12 45 16 68C20 92 43 107 67 103C83 100 96 90 103 76"
        stroke={strokeAccent}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M84 32C74 24 61 21 48 24C30 29 19 47 23 66C27 85 45 97 64 94C77 92 88 84 94 73"
        stroke={strokeMain}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Stylized bold italic UC monogram */}
      <g transform="skewX(-9) translate(10, 0)">
        {/* Letter U */}
        <path
          d="M36 41V66C36 74.5 41.5 80 50.5 80C59.5 80 65 74.5 65 66V41H57.2V65.5C57.2 70.2 54.5 73 50.5 73C46.5 73 43.8 70.2 43.8 65.5V41H36Z"
          fill={letterFill}
        />
        {/* Letter C */}
        <path
          d="M94.5 51.5C92.5 45 86.8 40.5 79.3 40.5C69.7 40.5 63.3 48 63.3 60.2C63.3 72.4 69.7 80 79.3 80C87.1 80 92.8 75.3 94.7 68.3L86.9 66.8C85.7 70.8 83 73 79.4 73C74.2 73 71.2 68.2 71.2 60.2C71.2 52.3 74.2 47.4 79.4 47.4C83 47.4 85.6 49.6 86.7 53.2L94.5 51.5Z"
          fill={letterFill}
        />
      </g>
    </svg>
  );
}

export default function BrandLogo({
  variant = 'light',
  showTagline = true,
  compact = false,
  className = '',
}) {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <UCEmblem
        variant={variant}
        className={compact ? 'w-10 h-10 shrink-0' : 'w-11 h-11 sm:w-12 sm:h-12 shrink-0'}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-[0.04em] uppercase ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-xl'
          } ${isLight ? 'text-white' : 'text-[#1E1A18]'}`}
        >
          URMILA <span className={isLight ? 'text-[#DFB678]' : 'text-[#6B2D2B]'}>CONSTRUCTIONS</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 inline-block self-start px-2 py-0.5 text-[10px] sm:text-[11px] italic font-serif tracking-wide border ${
              isLight
                ? 'text-[#F3DFC1] border-[#C4924A]/55 bg-black/15'
                : 'text-[#542120] border-[#6B2D2B]/40 bg-[#F8F6F1]'
            }`}
          >
            Believe in Quality &amp; Consistency
          </span>
        )}
      </div>
    </div>
  );
}
