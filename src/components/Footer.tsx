import { BrandLogo } from './BrandLogo';
import { WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/catalog';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl('Hola JSL, quiero hacer una consulta desde la web.');

  return (
    <footer className="bg-[#0D0B0A] text-[#E5DDD3] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <div className="flex items-center gap-3.5">
          <BrandLogo size="sm" variant="framed" />
          <div>
            <p className="font-display text-xl font-semibold text-white">JSL</p>
            <p className="text-xs text-[#B39377]">Moda Urbana · Marrón, Blanco y Negro</p>
          </div>
        </div>

        <nav aria-label="Pie de página" className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#inicio" className="hover:text-white transition-colors">
            Inicio
          </a>
          <a href="#catalogo" className="hover:text-white transition-colors">
            Catálogo
          </a>
          <a href="#guia-tallas" className="hover:text-white transition-colors">
            Guía de Tallas
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C4A484] hover:text-white transition-colors tabular-nums"
          >
            WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
          </a>
        </nav>

        <p className="text-xs text-[#8E7C6B]">
          © {new Date().getFullYear()} JSL. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
