import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CATALOG_PRODUCTS,
  PhotoViewMode,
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
  const [globalViewMode, setGlobalViewMode] = useState<PhotoViewMode>('model');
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

  const handleAddToOrder = (
    product: Product,
    size: ProductSize,
    photo = product.photos[0]
  ) => {
    setOrderItems((prev) => {
      const existingIdx = prev.findIndex(
        (entry) => entry.product.id === product.id && entry.size === size
      );
      if (existingIdx >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIdx
            ? { ...entry, quantity: entry.quantity + 1, photo }
            : entry
        );
      }
      return [...prev, { product, size, quantity: 1, photo }];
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
    <div className="min-h-screen flex flex-col bg-[#E8DACB] text-[#1C140E]">
      <Header orderCount={totalOrderUnits} onOpenDrawer={() => setDrawerOpen(true)} />

      <main className="flex-1">
        {/* 1. Logotipo de primero + Presentación */}
        <Hero />

        {/* 2. Sección de Catálogo organizado */}
        <section id="catalogo" className="py-16 sm:py-20 bg-[#E8DACB]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Encabezado y controles del catálogo */}
            <div className="flex flex-col gap-6 border-b border-[#C9AF94] pb-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#593D28]">
                    Catálogo JSL
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C140E]">
                    Colección Completa
                  </h2>
                </div>

                {/* Selector global de vista: Con modelo / Solo prenda */}
                <div
                  role="group"
                  aria-label="Modo de visualización del catálogo"
                  className="inline-flex items-center p-1 bg-[#DFCEBC] border border-[#C9AF94] self-start sm:self-auto"
                >
                  <button
                    type="button"
                    onClick={() => setGlobalViewMode('model')}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      globalViewMode === 'model'
                        ? 'bg-[#7C583B] text-white'
                        : 'text-[#593D28] hover:text-[#1C140E]'
                    }`}
                  >
                    Vista en modelo
                  </button>
                  <button
                    type="button"
                    onClick={() => setGlobalViewMode('garment')}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      globalViewMode === 'garment'
                        ? 'bg-[#7C583B] text-white'
                        : 'text-[#593D28] hover:text-[#1C140E]'
                    }`}
                  >
                    Vista solo prenda
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Filtros de categoría */}
                <div
                  role="tablist"
                  aria-label="Filtrar por categoría"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#DFCEBC] border border-[#C9AF94]"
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
                            ? 'bg-[#1C140E] text-white'
                            : 'text-[#593D28] hover:text-[#1C140E]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Buscador */}
                <div className="relative min-w-[240px]">
                  <Search
                    className="w-4 h-4 text-[#7C583B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar prenda o color..."
                    aria-label="Buscar prenda o color"
                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white border border-[#C9AF94] text-[#1C140E] placeholder:text-[#8E7C6B] focus:outline-none focus:border-[#7C583B]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Limpiar búsqueda"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7C583B] hover:text-[#1C140E] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Cuadrícula de productos (6 prendas en 3x2) */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    globalViewMode={globalViewMode}
                    onSelect={(p) => setSelectedProduct(p)}
                    onQuickAdd={handleAddToOrder}
                  />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center bg-white border border-[#D4C0AA] space-y-3">
                <p className="font-display text-2xl font-semibold text-[#1C140E]">
                  No encontramos prendas con ese filtro
                </p>
                <p className="text-sm text-[#593D28]">
                  Prueba otra categoría o limpia la búsqueda para ver las 10 prendas disponibles.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('Todos');
                    setSearchQuery('');
                  }}
                  className="mt-2 px-5 py-2.5 text-xs font-medium bg-[#7C583B] text-white hover:bg-[#1C140E] transition-colors cursor-pointer"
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
