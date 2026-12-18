import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, Share2, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  Product,
  ProductPhoto,
  ProductSize,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
  getAbsoluteAssetUrl,
  shareWithPhotos,
} from '../data/catalog';
import { ProductMedia } from './ProductMedia';

export interface OrderItem {
  product: Product;
  size: ProductSize;
  quantity: number;
  photo: ProductPhoto;
}

interface OrderDrawerProps {
  open: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: ProductSize, delta: number) => void;
  onRemoveItem: (productId: string, size: ProductSize) => void;
  onClearAll: () => void;
}

export function OrderDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
}: OrderDrawerProps) {
  const [shareNote, setShareNote] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setShareNote(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);

  const summaryLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} (${item.product.color}) — Talla ${item.size} × ${item.quantity}\n   Foto (${item.photo.label}): ${getAbsoluteAssetUrl(
        item.photo.src
      )}`
  );

  const fullOrderMessage =
    items.length > 0
      ? `Hola JSL, me gustaría confirmar disponibilidad y hacer este pedido:\n\n${summaryLines.join(
          '\n\n'
        )}\n\nTotal prendas: ${totalUnits}`
      : 'Hola JSL, me gustaría consultar sobre vuestras prendas.';

  const whatsappOrderUrl = buildWhatsAppUrl(fullOrderMessage);
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleShareOrderPhotos = async () => {
    setShareNote(null);
    const photosToShare = items.map((item, i) => ({
      src: item.photo.src,
      filename: `${i + 1}-${item.product.id}-${item.size}.png`,
    }));
    const result = await shareWithPhotos(photosToShare, fullOrderMessage);
    if (result === 'unsupported') {
      setShareNote('Tu navegador no permite adjuntar archivos directos; usa el botón principal que envía todas las fotos en enlace.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resumen de Mi Pedido"
      className="fixed inset-0 z-50 flex justify-end bg-[#3D2A1C]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#EFE4D7] h-full flex flex-col border-l border-[#C9AF94] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del panel */}
        <div className="px-6 py-5 bg-white border-b border-[#D4C0AA] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#7C583B]" strokeWidth={1.75} />
            <h2 className="font-display text-2xl font-semibold text-[#1C140E]">
              Mi Pedido
            </h2>
            <span className="text-xs font-medium text-[#7C583B] tabular-nums">
              ({totalUnits} {totalUnits === 1 ? 'prenda' : 'prendas'})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar Mi Pedido"
            className="p-2 text-[#1C140E] hover:bg-[#EFE4D7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de prendas */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 bg-[#DFCEBC] flex items-center justify-center text-[#593D28]">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="space-y-1.5 max-w-xs">
                <p className="font-display text-xl font-semibold text-[#1C140E]">
                  Tu selección está vacía
                </p>
                <p className="text-sm text-[#593D28]">
                  Añade prendas desde el catálogo para enviar tu lista completa con sus fotos directamente por WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-medium bg-[#7C583B] text-white hover:bg-[#1C140E] transition-colors cursor-pointer"
              >
                Volver al catálogo
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex gap-4 p-3.5 bg-white border border-[#D4C0AA]"
              >
                <div className="w-20 aspect-square shrink-0 overflow-hidden bg-white border border-[#EFE4D7]">
                  <ProductMedia
                    src={item.photo.src}
                    alt={item.product.name}
                    mode={item.photo.mode}
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#1C140E] leading-snug truncate">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Eliminar ${item.product.name}`}
                        className="text-[#8E7C6B] hover:text-[#1C140E] transition-colors p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#7C583B] mt-0.5">
                      {item.product.color} · Talla {item.size}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center border border-[#C9AF94] bg-[#F7EFE6]">
                      <button
                        type="button"
                        aria-label="Reducir cantidad"
                        onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                        className="p-1.5 text-[#1C140E] hover:bg-[#E8DACB] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-[#1C140E] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Aumentar cantidad"
                        onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                        className="p-1.5 text-[#1C140E] hover:bg-[#E8DACB] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pie del panel */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#D4C0AA] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#593D28]">Total seleccionado</span>
              <span className="font-semibold text-[#1C140E] tabular-nums">
                {totalUnits} {totalUnits === 1 ? 'prenda' : 'prendas'}
              </span>
            </div>

            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#7C583B] text-white hover:bg-[#1C140E] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
              <span>Enviar Pedido por WhatsApp (con fotos)</span>
            </a>

            {canShare && (
              <button
                type="button"
                onClick={handleShareOrderPhotos}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#F3EAE0] text-[#593D28] border border-[#C9AF94] hover:bg-[#E8DACB] transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Enviar imágenes adjuntas desde el móvil</span>
              </button>
            )}

            {shareNote && (
              <p className="text-xs text-[#593D28] leading-snug">{shareNote}</p>
            )}

            <div className="flex items-center justify-between text-xs text-[#7C583B] pt-1">
              <span className="tabular-nums">Chat: {WHATSAPP_NUMBER_DISPLAY}</span>
              <button
                type="button"
                onClick={onClearAll}
                className="underline underline-offset-4 hover:text-[#1C140E] transition-colors cursor-pointer"
              >
                Vaciar lista
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
