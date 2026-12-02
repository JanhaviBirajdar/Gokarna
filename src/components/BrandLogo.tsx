import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

const bundledBrandLogos = import.meta.glob<string>('../assets/brand/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
});

const autoDetectedLogo = Object.values(bundledBrandLogos)[0] ?? null;

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Renders the official Gokarna Realty logo when provided via `src/assets/brand/*`
 * or `BRAND_CONFIG.logoSrc`, strictly preserving original proportions (`object-contain`, `w-auto`).
 * Falls back cleanly to a typographic wordmark without inventing a synthetic emblem.
 */
export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const configuredSrc = variant === 'light' ? BRAND_CONFIG.logoLightSrc : BRAND_CONFIG.logoSrc;
  const src = configuredSrc ?? autoDetectedLogo;
  const textColor = variant === 'light' ? 'text-white' : 'text-[#123D2C]';
  const subColor = variant === 'light' ? 'text-[#D4B577]' : 'text-[#B89552]';

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={BRAND_CONFIG.brandName}
        onError={() => setImgFailed(true)}
        className={`h-10 sm:h-11 w-auto max-w-[190px] object-contain select-none ${className}`}
      />
    );
  }

  return (
    <div className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span
        className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${textColor}`}
      >
        Gokarna
      </span>
      <span className="mt-1 flex items-center gap-2">
        <span className="h-px w-4 bg-[#B89552]" aria-hidden="true" />
        <span
          className={`text-[10px] font-medium tracking-[0.34em] uppercase transition-colors duration-300 ${subColor}`}
        >
          Realty
        </span>
      </span>
    </div>
  );
}
