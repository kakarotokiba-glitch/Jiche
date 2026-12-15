import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CATALOG_PRODUCTS,
  Product,
  ProductCategory,
  ProductSize,
} from './data/catalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SizeAndProcessSection } from './components/SizeAndProcessSection';
import { WhatsAppSection } from './components/WhatsAppSection';
import { OrderDrawer, OrderItem } from './components/OrderDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === 'Todos' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.color.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const totalOrderUnits = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToOrder = (product: Product, size: ProductSize) => {
    setOrderItems((prev) => {
      const existingIdx = prev.findIndex(
        (entry) => entry.product.id === product.id && entry.size === size
      );
      if (existingIdx >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIdx ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setDrawerOpen(true);
  };

  const handleUpdateQty = (productId: string, size: ProductSize, delta: number) => {
    setOrderItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId && entry.size === size
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: ProductSize) => {
    setOrderItems((prev) =>
      prev.filter((entry) => !(entry.product.id === productId && entry.size === size))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#14110F]">
      <Header orderCount={totalOrderUnits} onOpenDrawer={() => setDrawerOpen(true)} />

      <main className="flex-1">
        {/* 1. Logotipo de primero + Presentación */}
        <Hero />

        {/* 2. Sección de Catálogo organizado */}
        <section id="catalogo" className="py-16 sm:py-20 bg-[#FAF8F5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Encabezado y controles del catálogo */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E5DDD3] pb-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#6F4E37]">
                  Catálogo JSL
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14110F]">
                  Colección Completa
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {/* Filtros de categoría */}
                <div
                  role="tablist"
                  aria-label="Filtrar por categoría"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE2] border border-[#E5DDD3]"
                >
                  {CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#14110F] text-white'
                            : 'text-[#4A3222] hover:text-[#14110F]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Buscador */}
                <div className="relative min-w-[220px]">
                  <Search
                    className="w-4 h-4 text-[#6F4E37] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar prenda o color..."
                    aria-label="Buscar prenda o color"
                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white border border-[#D7CBBF] text-[#14110F] placeholder:text-[#8E7C6B] focus:outline-none focus:border-[#4A3222]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Limpiar búsqueda"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6F4E37] hover:text-[#14110F] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Cuadrícula de productos */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={(p) => setSelectedProduct(p)}
                    onQuickAdd={handleAddToOrder}
                  />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center bg-white border border-[#E5DDD3] space-y-3">
                <p className="font-display text-2xl font-semibold text-[#14110F]">
                  No encontramos prendas con ese filtro
                </p>
                <p className="text-sm text-[#4A3222]/80">
                  Prueba otra categoría o limpia la búsqueda para ver las 9 prendas disponibles.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('Todos');
                    setSearchQuery('');
                  }}
                  className="mt-2 px-5 py-2.5 text-xs font-medium bg-[#14110F] text-white hover:bg-[#4A3222] transition-colors cursor-pointer"
                >
                  Mostrar todo el catálogo
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 3. Proceso y Guía de Tallas */}
        <SizeAndProcessSection />

        {/* 4. Sección de Chat Directo WhatsApp */}
        <WhatsAppSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToOrder={handleAddToOrder}
      />

      <OrderDrawer
        open={drawerOpen}
        items={orderItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setOrderItems([])}
      />
    </div>
  );
}
