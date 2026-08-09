import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'monogram' | 'header';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  size = 'md',
  className = '',
  onClick
}) => {
  if (variant === 'monogram') {
    const dimensions = {
      sm: 'w-8 h-8 text-xs',
      md: 'w-12 h-12 text-sm',
      lg: 'w-16 h-16 text-base',
      xl: 'w-24 h-24 text-xl'
    }[size];

    return (
      <div
        onClick={onClick}
        className={`relative flex items-center justify-center border border-white/20 bg-neutral-950 p-1 shadow-2xl transition-all duration-300 hover:border-white/40 cursor-pointer ${dimensions} ${className}`}
        style={{
          boxShadow: '0 0 12px rgba(255, 255, 255, 0.05), inset 0 0 1px rgba(255, 255, 255, 0.3)'
        }}
      >
        <div className="w-full h-full border border-white/30 flex items-center justify-center p-0.5">
          <span className="font-serif font-semibold tracking-tighter silver-gradient-text text-center select-none">
            S<sub className="text-[0.6em] -bottom-0.5 font-sans font-light">1</sub>
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'header') {
    return (
      <div
        onClick={onClick}
        className={`flex items-center gap-3 group cursor-pointer select-none ${className}`}
      >
        {/* S1 Double Border Metallic Box Monogram */}
        <div className="relative w-9 h-9 border border-white/20 bg-neutral-950 p-0.5 shadow-md transition-all duration-300 group-hover:border-white/40">
          <div className="w-full h-full border border-white/30 flex items-center justify-center bg-gradient-to-b from-neutral-900 to-black">
            <span className="font-serif text-lg font-bold silver-gradient-text leading-none tracking-tight">
              S<span className="text-xs font-sans font-normal ml-0.5">1</span>
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <span className="font-cinzel text-sm sm:text-base font-semibold tracking-[0.25em] text-white group-hover:text-neutral-200 transition-colors">
            SIGNATURE ONE
          </span>
          <span className="font-sans text-[8px] sm:text-[9px] font-medium tracking-[0.3em] text-neutral-400 uppercase -mt-0.5">
            Curated Luxury Fragrances
          </span>
        </div>
      </div>
    );
  }

  // Full Brand Badge (as seen in the primary packaging reference image)
  return (
    <div
      onClick={onClick}
      className={`relative inline-flex flex-col items-center justify-center border-2 border-white/20 bg-neutral-950 p-6 sm:p-8 text-center max-w-sm w-full shadow-2xl transition-all duration-500 hover:border-white/40 cursor-pointer ${className}`}
      style={{
        boxShadow: '0 20px 50px rgba(0,0,0,0.9), 0 0 1px 1px rgba(255,255,255,0.2)'
      }}
    >
      {/* Inner fine border line */}
      <div className="w-full border border-white/30 p-6 flex flex-col items-center justify-center relative">
        {/* Large Monogram S1 */}
        <div className="font-serif text-5xl sm:text-6xl font-bold silver-gradient-text tracking-tight mb-3">
          S<span className="text-3xl sm:text-4xl font-sans font-normal">1</span>
        </div>

        {/* SIGNATURE ONE */}
        <div className="font-cinzel text-base sm:text-lg font-semibold tracking-[0.35em] text-white my-2 uppercase border-t border-white/10 pt-3 w-full">
          SIGNATURE ONE
        </div>

        {/* Diamond Divider */}
        <div className="flex items-center justify-center w-full my-2 text-neutral-400">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          <span className="px-2 text-[10px] text-neutral-300">✦</span>
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        </div>

        {/* CURATED LUXURY FRAGRANCES */}
        <div className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.35em] text-neutral-300 uppercase">
          Curated Luxury Fragrances
        </div>
      </div>
    </div>
  );
};
