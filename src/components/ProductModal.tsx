import { useState, useEffect } from 'react';
import { Check, MessageCircle, Plus, X } from 'lucide-react';
import { Product, ProductSize, buildWhatsAppUrl } from '../data/catalog';
import { ProductMedia } from './ProductMedia';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToOrder: (product: Product, size: ProductSize) => void;
}

export function ProductModal({ product, onClose, onAddToOrder }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [activeAngle, setActiveAngle] = useState<'front' | 'back'>('front');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedSize('M');
    setActiveAngle('front');
    setAddedFeedback(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const displayedImage =
    activeAngle === 'back' && product.secondaryImage
      ? product.secondaryImage
      : product.image;

  const whatsAppUrl = buildWhatsAppUrl(
    `Hola JSL, quiero pedir o consultar por:\n• Prenda: ${product.name}\n• Color: ${product.color}\n• Talla: ${selectedSize}\n¿Está disponible?`
  );

  const handleAdd = () => {
    onAddToOrder(product, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14110F]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-[#E5DDD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-3 right-3 z-10 p-2 bg-white/95 text-[#14110F] border border-[#E5DDD3] hover:bg-[#14110F] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Galería izquierda */}
        <div className="md:w-1/2 bg-[#EFEAE2] flex flex-col">
          <div className="aspect-[3/4] w-full overflow-hidden flex-1">
            <ProductMedia
              src={displayedImage}
              alt={`${product.name} vista ${activeAngle === 'back' ? 'trasera' : 'frontal'}`}
              transform={product.imageTransform}
              className="w-full h-full"
            />
          </div>

          {product.secondaryImage && (
            <div className="grid grid-cols-2 border-t border-[#E5DDD3] bg-[#FAF8F5]">
              <button
                type="button"
                onClick={() => setActiveAngle('front')}
                className={`py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeAngle === 'front'
                    ? 'bg-[#14110F] text-white'
                    : 'text-[#4A3222] hover:bg-[#EFEAE2]'
                }`}
              >
                Vista Frontal
              </button>
              <button
                type="button"
                onClick={() => setActiveAngle('back')}
                className={`py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeAngle === 'back'
                    ? 'bg-[#14110F] text-white'
                    : 'text-[#4A3222] hover:bg-[#EFEAE2]'
                }`}
              >
                Vista Espalda
              </button>
            </div>
          )}
        </div>

        {/* Módulo de selección derecha */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
          <div className="space-y-5">
            <div className="space-y-1.5 pr-8">
              <p className="text-xs uppercase tracking-wider font-medium text-[#6F4E37]">
                {product.category} · {product.color}
              </p>
              <h2
                id="modal-product-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#14110F] leading-tight"
              >
                {product.name}
              </h2>
            </div>

            <p className="text-sm text-[#4A3222]/90 leading-relaxed">
              {product.description}
            </p>

            <ul className="space-y-1.5 text-sm text-[#4A3222] border-t border-b border-[#EFEAE2] py-4">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="text-[#6F4E37] font-bold" aria-hidden="true">
                    —
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {/* Selector de tallas */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-wider font-semibold text-[#14110F]">
                  Selecciona tu talla
                </span>
                <span className="text-[#6F4E37]">Talla seleccionada: {selectedSize}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 text-sm font-semibold border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#14110F] text-white border-[#14110F]'
                        : 'bg-[#FAF8F5] text-[#14110F] border-[#D7CBBF] hover:border-[#4A3222]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#4A3222] text-white hover:bg-[#14110F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
              <span>Pedir talla {selectedSize} por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-white text-[#14110F] border border-[#14110F] hover:bg-[#EFEAE2] transition-colors cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4 text-[#4A3222]" />
                  <span>Añadido a Mi Pedido</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Añadir a Mi Pedido ({selectedSize})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
