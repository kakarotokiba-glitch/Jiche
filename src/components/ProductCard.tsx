import { useState } from 'react';
import { Eye, MessageCircle, Plus, RotateCw } from 'lucide-react';
import { Product, ProductSize, buildWhatsAppUrl } from '../data/catalog';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product, size: ProductSize) => void;
}

export function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  const [showBack, setShowBack] = useState(false);

  const activeImage =
    showBack && product.secondaryImage ? product.secondaryImage : product.image;

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hola JSL, estoy interesado en la prenda "${product.name}" (${product.color}). ¿Podrían confirmarme tallas disponibles y precio?`
  );

  return (
    <article className="group flex flex-col bg-white border border-[#E5DDD3] hover:border-[#6F4E37] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Imagen principal 3:4 */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE2]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`Ver detalles de ${product.name}`}
          className="w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#4A3222]"
        >
          <ProductMedia
            src={activeImage}
            alt={`${product.name} — ${showBack ? 'Espalda' : 'Frente'}`}
            transform={product.imageTransform}
            className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
          />
        </button>

        {/* Botón frente / espalda para prendas con doble foto */}
        {product.secondaryImage && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowBack((prev) => !prev);
            }}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#14110F]/90 text-white hover:bg-[#4A3222] transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{showBack ? 'Ver frente' : 'Ver espalda'}</span>
          </button>
        )}
      </div>

      {/* Información de la prenda */}
      <div className="flex flex-col flex-1 justify-between p-5 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#6F4E37]">
            <span className="uppercase tracking-wider font-medium">
              {product.category} · {product.color}
            </span>
            {product.featuredTag && (
              <span className="font-semibold text-[#4A3222] whitespace-nowrap">
                {product.featuredTag}
              </span>
            )}
          </div>

          <h3 className="text-base font-semibold text-[#14110F] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#4A3222] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-sm text-[#4A3222]/85 leading-snug line-clamp-2">
            {product.subtitle}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#F0EAE1]">
          <div className="flex items-center justify-between text-xs text-[#6F4E37]">
            <span>Tallas disponibles</span>
            <span className="font-medium text-[#14110F] tabular-nums">
              {product.sizes.join(' · ')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onQuickAdd(product, 'M')}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium bg-[#14110F] text-white hover:bg-[#4A3222] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Añadir</span>
            </button>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium bg-[#FAF8F5] text-[#4A3222] border border-[#D7CBBF] hover:border-[#4A3222] hover:bg-[#4A3222] hover:text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-[#6F4E37] hover:text-[#14110F] transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Elegir talla y ver detalle</span>
          </button>
        </div>
      </div>
    </article>
  );
}
