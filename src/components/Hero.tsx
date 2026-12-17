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
      className="bg-[#DFCEBC] border-b border-[#C9AF94]"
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
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#593D28]">
                    Colección Oficial
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1C140E] tracking-tight">
                    JSL Studio
                  </p>
                </div>
              </div>

              <h1 className="font-display text-[clamp(2.4rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#1C140E] text-balance max-w-xl">
                Moda urbana definida por el contraste entre marrón, blanco y negro.
              </h1>

              <p className="text-base text-[#3D2A1C] leading-relaxed max-w-lg">
                Cazadoras efecto piel y sudaderas de estudio seleccionadas para vestir con carácter. Explora cada prenda en modelo, frente, espalda y vista limpia, y realiza tu pedido por WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#catalogo"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#7C583B] text-white hover:bg-[#1C140E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C583B]"
                >
                  <span>Explorar Catálogo</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
                </a>

                <a
                  href={quickChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-white text-[#1C140E] border border-[#1C140E] hover:bg-[#1C140E] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C583B]"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  <span>Chat WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Franja informativa inferior limpia */}
            <div className="pt-6 border-t border-[#C9AF94] grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#593D28] font-medium">
                  Colección
                </p>
                <p className="mt-1 font-semibold text-[#1C140E] tabular-nums">6 Prendas</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#593D28] font-medium">
                  Tallas
                </p>
                <p className="mt-1 font-semibold text-[#1C140E]">S · M · L · XL</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#593D28] font-medium">
                  Atención Directa
                </p>
                <p className="mt-1 font-semibold text-[#1C140E] tabular-nums truncate">
                  {WHATSAPP_NUMBER_DISPLAY}
                </p>
              </div>
            </div>
          </div>

          {/* Columna derecha: Composición editorial en tonos marrón claro, blanco y negro */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 min-h-[380px] lg:min-h-[520px]">
            <div className="relative overflow-hidden bg-[#EFE4D7] border border-[#C9AF94]">
              <ProductMedia
                src="/assets/aistudio/file_00000000d5c881f58c6c484230cc655c_c049e68b.png"
                alt="Cazadora Bomber Efecto Piel Negra en modelo"
                mode="model"
                className="h-full"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#3D2A1C]/90 via-[#3D2A1C]/45 to-transparent text-white">
                <p className="text-xs uppercase tracking-wider text-[#E8DACB]">Abrigos</p>
                <p className="font-display text-lg font-semibold leading-snug">
                  Bomber Efecto Piel
                </p>
              </div>
            </div>

            <div className="grid grid-rows-2 gap-4">
              <div className="relative overflow-hidden bg-white border border-[#C9AF94]">
                <ProductMedia
                  src="/assets/aistudio/file_000000003b9c81f5a8c7840d6605cc6a_410fb474.png"
                  alt="Sudadera Half-Zip Nice NY Arena en modelo"
                  mode="model"
                  className="h-full"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#3D2A1C]/85 via-[#3D2A1C]/35 to-transparent text-white">
                  <p className="text-[11px] uppercase tracking-wider text-[#E8DACB]">Tono Tierra</p>
                  <p className="font-display text-base font-semibold">Half-Zip Arena</p>
                </div>
              </div>

              <div className="relative overflow-hidden bg-white border border-[#C9AF94]">
                <ProductMedia
                  src="/assets/aistudio/file_00000000c7d081f5ae283dc7fa3ad10f_3f2ff13a.png"
                  alt="Sudadera Stencil OFF Blanca vista espalda en modelo"
                  mode="model"
                  className="h-full"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#3D2A1C]/85 via-[#3D2A1C]/35 to-transparent text-white">
                  <p className="text-[11px] uppercase tracking-wider text-[#E8DACB]">Nuevo</p>
                  <p className="font-display text-base font-semibold">Stencil OFF Blanca</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
