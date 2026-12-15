import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'framed' | 'blend';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-20 h-20',
  xl: 'w-28 h-28 sm:w-32 sm:h-32',
};

export function BrandLogo({ size = 'md', variant = 'framed', className = '' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  const containerStyle =
    variant === 'framed'
      ? 'bg-white border border-[#E5DDD3] shadow-xs'
      : 'bg-white';

  return (
    <div
      className={`relative overflow-hidden shrink-0 select-none ${SIZE_CLASSES[size]} ${containerStyle} ${className}`}
    >
      {!failed ? (
        <img
          src={BRAND_LOGO_URL}
          alt="Logotipo oficial JSL"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center scale-[1.18] mix-blend-multiply"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-white text-[#14110F] font-display font-bold text-xl tracking-tight">
          JSL
        </div>
      )}
    </div>
  );
}
