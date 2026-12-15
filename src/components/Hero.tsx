import { ArrowDown, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ProductMedia } from './ProductMedia';
import { WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/catalog';

export function Hero() {
  const quickChatUrl = buildWhatsAppUrl(
    'Hola JSL, me gustaría consultar información sobre el catálogo actual.'
  );

  return (
    <section
      id="inicio"
      className="bg-[#FAF8F5] border-b border-[#E5DDD3]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Columna izquierda: Logotipo de primero + titular editorial */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Logotipo prominente al inicio */}
              <div className="flex items-center gap-4">
                <BrandLogo size="xl" variant="framed" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
                    Colección Oficial
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#14110F] tracking-tight">
                    JSL Studio
                  </p>
                </div>
              </div>

              <h1 className="font-display text-[clamp(2.4rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#14110F] text-balance max-w-xl">
                Moda urbana definida por el contraste entre marrón, blanco y negro.
              </h1>

              <p className="text-base text-[#4A3222]/90 leading-relaxed max-w-lg">
                Prendas exteriores acolchadas, cazadoras efecto piel y sudaderas de algodón grueso seleccionadas para vestir con carácter. Consulta tallas y disponibilidad directamente por WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#catalogo"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#4A3222] text-white hover:bg-[#14110F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3222]"
                >
                  <span>Explorar Catálogo</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
                </a>

                <a
                  href={quickChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-white text-[#14110F] border border-[#14110F] hover:bg-[#14110F] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3222]"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  <span>Chat WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Franja informativa inferior limpia */}
            <div className="pt-6 border-t border-[#E5DDD3] grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6F4E37] font-medium">
                  Prendas
                </p>
                <p className="mt-1 font-semibold text-[#14110F] tabular-nums">9 Modelos</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6F4E37] font-medium">
                  Tallas
                </p>
                <p className="mt-1 font-semibold text-[#14110F]">S · M · L · XL</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6F4E37] font-medium">
                  Atención Directa
                </p>
                <p className="mt-1 font-semibold text-[#14110F] tabular-nums truncate">
                  {WHATSAPP_NUMBER_DISPLAY}
                </p>
              </div>
            </div>
          </div>

          {/* Columna derecha: Composición visual en blanco, marrón y negro */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 min-h-[380px] lg:min-h-[520px]">
            <div className="relative overflow-hidden bg-[#14110F] border border-[#2B221B]">
              <ProductMedia
                src="/assets/aistudio/IMG-20261215-WA0057_d2a1e794.jpg"
                alt="Sudadera Signature JSL Negra"
                transform="rotate-180"
                className="h-full"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#14110F]/90 via-[#14110F]/45 to-transparent text-white">
                <p className="text-xs uppercase tracking-wider text-[#D6C3B0]">Insignia JSL</p>
                <p className="font-display text-lg font-semibold leading-snug">
                  Sudadera Signature Negra
                </p>
              </div>
            </div>

            <div className="grid grid-rows-2 gap-4">
              <div className="relative overflow-hidden bg-[#EFEAE2] border border-[#E5DDD3]">
                <ProductMedia
                  src="/assets/aistudio/IMG-20261215-WA0059_10fd781f.jpg"
                  alt="Plumífero Icon2 Capucha Blanco"
                  className="h-full"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#14110F]/85 via-[#14110F]/35 to-transparent text-white">
                  <p className="text-[11px] uppercase tracking-wider text-[#D6C3B0]">Abrigos</p>
                  <p className="font-display text-base font-semibold">Plumífero Icon2</p>
                </div>
              </div>

              <div className="relative overflow-hidden bg-[#4A3222] border border-[#3A2619]">
                <ProductMedia
                  src="/assets/aistudio/IMG-20261215-WA0061_564fc0dd.jpg"
                  alt="Sudadera Half-Zip Nice NY Arena"
                  className="h-full"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#14110F]/85 via-[#14110F]/35 to-transparent text-white">
                  <p className="text-[11px] uppercase tracking-wider text-[#D6C3B0]">Tono Tierra</p>
                  <p className="font-display text-base font-semibold">Half-Zip Nice NY Arena</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
