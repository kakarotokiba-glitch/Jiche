import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface ProductMediaProps {
  src: string;
  alt: string;
  transform?: 'none' | 'rotate-90' | 'rotate-180';
  className?: string;
}

export function ProductMedia({
  src,
  alt,
  transform = 'none',
  className = '',
}: ProductMediaProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EFEAE2] to-[#E3D9CC] text-[#4A3222] p-6 text-center ${className}`}
      >
        <Shirt className="w-8 h-8 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-[#4A3222]/80">{alt}</span>
      </div>
    );
  }

  if (transform === 'rotate-90') {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-[#EFEAE2] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-[133.4%] h-[75%] max-w-none object-cover rotate-90 transition-transform duration-300 ease-out"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#EFEAE2] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover object-center transition-transform duration-300 ease-out ${
          transform === 'rotate-180' ? 'rotate-180' : ''
        }`}
      />
    </div>
  );
}
