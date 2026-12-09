import React, { useState } from 'react';
import { BRAND_INFO } from '../../data/mockData';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'header';
  onClick?: () => void;
  withGlass?: boolean;
  whiteOnDark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  onClick,
  withGlass = false,
  whiteOnDark = false,
}) => {
  const [imgError, setImgError] = useState(false);

  const containerSizes = {
    sm: 'h-10 sm:h-12',
    md: 'h-14 sm:h-16 md:h-20',
    header: 'h-[108px] sm:h-[112px] lg:h-24',
    lg: 'h-20 sm:h-24 md:h-28',
  };

  const glassClasses = withGlass
    ? 'bg-white/95 hover:bg-white backdrop-blur-md px-5 sm:px-7 py-2 sm:py-2.5 rounded-2xl border border-white/90 shadow-[0_6px_25px_rgba(0,0,0,0.35)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
    : '';

  const logoSrc = BRAND_INFO.logoUrl;

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center justify-center cursor-pointer select-none group transition-all duration-300 hover:scale-105 active:scale-95 ${containerSizes[size]} ${glassClasses} ${className}`}
      role="button"
      tabIndex={0}
      title={BRAND_INFO.name}
    >
      {!imgError ? (
        <img
          src={logoSrc}
          alt={BRAND_INFO.name}
          referrerPolicy="no-referrer"
          className={`h-full w-auto max-h-full object-contain transition-all duration-300 ${
            whiteOnDark
              ? 'brightness-0 invert drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]'
              : 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.18)]'
          }`}
          onError={() => setImgError(true)}
        />
      ) : (
        <span
          className={`font-brand font-black text-lg sm:text-xl tracking-tight whitespace-nowrap ${
            whiteOnDark ? 'text-white' : 'text-[#412213]'
          }`}
        >
          {BRAND_INFO.name}
        </span>
      )}
    </div>
  );
};
