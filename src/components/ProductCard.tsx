import { useEffect, useState } from 'react';
import { Eye, MessageCircle, Plus } from 'lucide-react';
import {
  PhotoViewMode,
  Product,
  ProductPhoto,
  ProductSize,
  buildWhatsAppUrl,
  getAbsoluteAssetUrl,
} from '../data/catalog';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  globalViewMode: PhotoViewMode;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product, size: ProductSize, photo: ProductPhoto) => void;
}

export function ProductCard({
  product,
  globalViewMode,
  onSelect,
  onQuickAdd,
}: ProductCardProps) {
  const getInitialIndex = (mode: PhotoViewMode) => {
    const idx = product.photos.findIndex((p) => p.mode === mode);
    return idx >= 0 ? idx : 0;
  };

  const [photoIndex, setPhotoIndex] = useState<number>(() =>
    getInitialIndex(globalViewMode)
  );

  useEffect(() => {
    setPhotoIndex(getInitialIndex(globalViewMode));
  }, [globalViewMode, product.id]);

  const activePhoto = product.photos[photoIndex] ?? product.photos[0];
  const photoFullUrl = getAbsoluteAssetUrl(activePhoto.src);

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hola JSL, estoy interesado en esta prenda:\n• Prenda: ${product.name} (${product.color})\n• Vista: ${activePhoto.label}\n• Foto: ${photoFullUrl}\n\n¿Podrían confirmarme tallas disponibles y precio?`
  );

  return (
    <article className="group flex flex-col bg-white border border-[#D4C0AA] hover:border-[#7C583B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Imagen principal 4:5 adaptada a las fotos de estudio */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3EAE0] border-b border-[#EFE4D7]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`Ver detalles de ${product.name}`}
          className="w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7C583B]"
        >
          <ProductMedia
            src={activePhoto.src}
            alt={`${product.name} — ${activePhoto.label}`}
            mode={activePhoto.mode}
            className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
          />
        </button>
      </div>

      {/* Tira interactiva de miniaturas: todas las fotos visibles y organizadas */}
      <div
        className={`grid border-b border-[#EFE4D7] bg-[#F7EFE6] ${
          product.photos.length === 4 ? 'grid-cols-4' : 'grid-cols-2'
        }`}
      >
        {product.photos.map((photo, idx) => {
          const isSelected = idx === photoIndex;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setPhotoIndex(idx)}
              className={`flex items-center gap-2 p-2 text-left transition-colors cursor-pointer ${
                idx > 0 ? 'border-l border-[#E5D5C3]' : ''
              } ${
                isSelected
                  ? 'bg-[#7C583B] text-white'
                  : 'text-[#593D28] hover:bg-[#E8DACB]'
              }`}
              title={photo.label}
            >
              <div className="w-8 h-8 shrink-0 overflow-hidden border border-[#D4C0AA]/60 bg-white">
                <img
                  src={photo.src}
                  alt={`${product.name} ${photo.label}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    photo.mode === 'garment'
                      ? 'object-contain p-0.5'
                      : 'object-cover object-top'
                  }`}
                />
              </div>
              {product.photos.length <= 2 && (
                <span className="text-xs font-medium whitespace-nowrap truncate">
                  {photo.label}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Información de la prenda */}
      <div className="flex flex-col flex-1 justify-between p-5 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#7C583B]">
            <span className="uppercase tracking-wider font-medium">
              {product.category} · {product.color}
            </span>
            {product.featuredTag && (
              <span className="font-semibold text-[#593D28] whitespace-nowrap">
                {product.featuredTag}
              </span>
            )}
          </div>

          <h3 className="text-base font-semibold text-[#1C140E] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#7C583B] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-sm text-[#593D28]/90 leading-snug line-clamp-2">
            {product.subtitle}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#EFE4D7]">
          <div className="flex items-center justify-between text-xs text-[#7C583B]">
            <span>Tallas disponibles</span>
            <span className="font-medium text-[#1C140E] tabular-nums">
              {product.sizes.join(' · ')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onQuickAdd(product, 'M', activePhoto)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium bg-[#1C140E] text-white hover:bg-[#7C583B] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Añadir</span>
            </button>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium bg-[#F3EAE0] text-[#593D28] border border-[#C9AF94] hover:border-[#7C583B] hover:bg-[#7C583B] hover:text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Pedir</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-[#7C583B] hover:text-[#1C140E] transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Elegir talla y ver detalle</span>
          </button>
        </div>
      </div>
    </article>
  );
}
