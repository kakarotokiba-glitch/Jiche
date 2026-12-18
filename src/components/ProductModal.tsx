import { useState, useEffect } from 'react';
import { Check, MessageCircle, Plus, Share2, X } from 'lucide-react';
import {
  Product,
  ProductPhoto,
  ProductSize,
  buildWhatsAppUrl,
  getAbsoluteAssetUrl,
  shareWithPhotos,
} from '../data/catalog';
import { ProductMedia } from './ProductMedia';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToOrder: (product: Product, size: ProductSize, photo: ProductPhoto) => void;
}

export function ProductModal({ product, onClose, onAddToOrder }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [photoIndex, setPhotoIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSize('M');
    setPhotoIndex(0);
    setAddedFeedback(false);
    setShareNote(null);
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

  const activePhoto = product.photos[photoIndex] ?? product.photos[0];
  const photoFullUrl = getAbsoluteAssetUrl(activePhoto.src);

  const orderMessage = `Hola JSL, quiero pedir esta prenda:\n• Prenda: ${product.name}\n• Color: ${product.color}\n• Talla: ${selectedSize}\n• Vista: ${activePhoto.label}\n• Foto: ${photoFullUrl}\n\n¿Está disponible?`;
  const whatsAppUrl = buildWhatsAppUrl(orderMessage);

  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleAdd = () => {
    onAddToOrder(product, selectedSize, activePhoto);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleShareWithPhoto = async () => {
    setShareNote(null);
    const result = await shareWithPhotos(
      [{ src: activePhoto.src, filename: `${product.id}-${selectedSize}.png` }],
      orderMessage
    );
    if (result === 'unsupported') {
      setShareNote('Tu navegador no permite adjuntar archivos directos; usa el botón principal que incluye el enlace de la foto.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D2A1C]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-[#D4C0AA] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-3 right-3 z-10 p-2 bg-white/95 text-[#1C140E] border border-[#D4C0AA] hover:bg-[#7C583B] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Galería izquierda */}
        <div className="md:w-1/2 bg-[#F3EAE0] flex flex-col border-b md:border-b-0 md:border-r border-[#D4C0AA]">
          <div className="aspect-[4/5] w-full overflow-hidden flex-1">
            <ProductMedia
              src={activePhoto.src}
              alt={`${product.name} — ${activePhoto.label}`}
              mode={activePhoto.mode}
              className="w-full h-full"
            />
          </div>

          <div
            className={`grid border-t border-[#D4C0AA] bg-[#F7EFE6] ${
              product.photos.length === 4 ? 'grid-cols-4' : 'grid-cols-2'
            }`}
          >
            {product.photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setPhotoIndex(idx)}
                className={`py-2.5 px-2 text-xs font-medium transition-colors cursor-pointer truncate ${
                  idx > 0 ? 'border-l border-[#D4C0AA]' : ''
                } ${
                  idx === photoIndex
                    ? 'bg-[#7C583B] text-white'
                    : 'text-[#593D28] hover:bg-[#E8DACB]'
                }`}
              >
                {product.photos.length === 4 ? photo.shortLabel : photo.label}
              </button>
            ))}
          </div>
        </div>

        {/* Módulo de selección derecha */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
          <div className="space-y-5">
            <div className="space-y-1.5 pr-8">
              <p className="text-xs uppercase tracking-wider font-medium text-[#7C583B]">
                {product.category} · {product.color}
              </p>
              <h2
                id="modal-product-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#1C140E] leading-tight"
              >
                {product.name}
              </h2>
            </div>

            <p className="text-sm text-[#593D28] leading-relaxed">
              {product.description}
            </p>

            <ul className="space-y-1.5 text-sm text-[#593D28] border-t border-b border-[#EFE4D7] py-4">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="text-[#7C583B] font-bold" aria-hidden="true">
                    —
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {/* Selector de tallas */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-wider font-semibold text-[#1C140E]">
                  Selecciona tu talla
                </span>
                <span className="text-[#7C583B]">Talla seleccionada: {selectedSize}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 text-sm font-semibold border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#1C140E] text-white border-[#1C140E]'
                        : 'bg-[#F7EFE6] text-[#1C140E] border-[#C9AF94] hover:border-[#7C583B]'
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
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#7C583B] text-white hover:bg-[#1C140E] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
              <span>Pedir talla {selectedSize} por WhatsApp (con foto)</span>
            </a>

            {canShare && (
              <button
                type="button"
                onClick={handleShareWithPhoto}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#F3EAE0] text-[#593D28] border border-[#C9AF94] hover:bg-[#E8DACB] transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Enviar archivo de imagen por el móvil</span>
              </button>
            )}

            {shareNote && (
              <p className="text-xs text-[#593D28] leading-snug">{shareNote}</p>
            )}

            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-white text-[#1C140E] border border-[#1C140E] hover:bg-[#EFE4D7] transition-colors cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4 text-[#7C583B]" />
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
