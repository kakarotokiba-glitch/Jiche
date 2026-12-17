import { useState } from 'react';
import { Shirt } from 'lucide-react';
import { PhotoViewMode } from '../data/catalog';

interface ProductMediaProps {
  src: string;
  alt: string;
  mode?: PhotoViewMode;
  className?: string;
}

export function ProductMedia({
  src,
  alt,
  mode = 'model',
  className = '',
}: ProductMediaProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EFE4D7] to-[#DFCEBC] text-[#593D28] p-6 text-center ${className}`}
      >
        <Shirt className="w-8 h-8 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-[#593D28]/80">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${
        mode === 'garment' ? 'bg-white' : 'bg-[#F3EAE0]'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full transition-transform duration-300 ease-out ${
          mode === 'garment' ? 'object-contain p-3' : 'object-cover object-top'
        }`}
      />
    </div>
  );
}
