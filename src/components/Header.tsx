import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  orderCount: number;
  onOpenDrawer: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#guia-tallas', label: 'Tallas' },
  { href: '#whatsapp', label: 'WhatsApp' },
];

export function Header({ orderCount, onOpenDrawer }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#EFE4D7]/95 backdrop-blur-sm border-b border-[#D4C0AA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Logotipo JSL y marca */}
        <a
          href="#inicio"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C583B]"
        >
          <BrandLogo size="sm" variant="framed" />
          <span className="font-display text-2xl font-bold tracking-tight text-[#1C140E]">
            JSL
          </span>
        </a>

        {/* Zona 2: Enlaces de navegación */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#593D28]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#1C140E] transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C583B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal única */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#7C583B] text-white hover:bg-[#1C140E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C583B]"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            <span>Mi Pedido</span>
            <span className="tabular-nums font-semibold">({orderCount})</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 text-[#1C140E] hover:bg-[#DFCEBC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[#D4C0AA] bg-[#EFE4D7] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-2 text-sm font-medium text-[#1C140E] hover:bg-[#DFCEBC] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
