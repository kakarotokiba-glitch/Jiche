export type ProductCategory = 'Todos' | 'Abrigos' | 'Half-Zip' | 'Sudaderas';

export type ProductSize = 'S' | 'M' | 'L' | 'XL';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Todos'>;
  color: string;
  subtitle: string;
  description: string;
  details: string[];
  sizes: ProductSize[];
  image: string;
  secondaryImage?: string;
  imageTransform?: 'none' | 'rotate-90' | 'rotate-180';
  featuredTag?: string;
}

export const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261128-WA2318_1__7d095969.jpg';
export const WHATSAPP_NUMBER_DISPLAY = '+34 613 58 72 55';
export const WHATSAPP_NUMBER_RAW = '34613587255';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encoded}`;
}

export const CATEGORIES: ProductCategory[] = ['Todos', 'Abrigos', 'Half-Zip', 'Sudaderas'];

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'puffer-icon2-blanco',
    name: 'Plumífero Icon2 Capucha',
    category: 'Abrigos',
    color: 'Blanco Marfil',
    subtitle: 'Acolchado térmico · Ribete bicolor en capucha',
    description:
      'Chaqueta acolchada de corte contemporáneo con relleno térmico ligero, bolsillo táctico con parche en la manga izquierda y detalles tricolores en el ribete interior de la capucha.',
    details: [
      'Cierre frontal completo con cremallera sellada',
      'Bolsillos laterales profundos y bolsillo en manga',
      'Acabado mate suave en tono blanco marfil',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0059_10fd781f.jpg',
    featuredTag: 'Destacado',
  },
  {
    id: 'puffer-negro-ribete',
    name: 'Plumífero Urbano Ribete Arena',
    category: 'Abrigos',
    color: 'Negro Ónix',
    subtitle: 'Acolchado alto · Cremallera contraste blanco y marrón',
    description:
      'Chaqueta acolchada en negro profundo con cremallera central de contraste en blanco y tono marrón tostado. Capucha envolvente y puños elásticos diseñados para el frío urbano.',
    details: [
      'Tejido exterior técnico resistente al viento',
      'Ribete de cremallera en contraste blanco y ocre marrón',
      'Corte estructurado con bolsillos laterales',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0055_8554683f.jpg',
    imageTransform: 'rotate-90',
  },
  {
    id: 'bomber-piel-negra',
    name: 'Cazadora Bomber Efecto Piel',
    category: 'Abrigos',
    color: 'Negro Mate',
    subtitle: 'Acabado cuero sintético · Cuello y puños acanalados',
    description:
      'Bomber atemporal en efecto piel negra satinada con cuello bomber clásico, puños y cintura de canalé elástico. Bolsillos frontales inclinados con cremallera metálica.',
    details: [
      'Exterior efecto piel flexible de tacto suave',
      'Forro interior acolchado para mayor confort',
      'Cremalleras metálicas en frente y bolsillos',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0064_cf207879.jpg',
    featuredTag: 'Edición Limitada',
  },
  {
    id: 'hoodie-jsl-negra',
    name: 'Sudadera Signature JSL',
    category: 'Sudaderas',
    color: 'Negro Profundo',
    subtitle: 'Monograma JSL bordado · Algodón grueso con capucha',
    description:
      'La prenda insignia de la colección JSL. Sudadera con capucha confeccionada en felpa pesada negra con el monograma JSL en blanco nítido en el pecho y bolsillo canguro frontal.',
    details: [
      'Emblema oficial JSL en contraste blanco',
      'Capucha doble capa con cordones negros de puntera metálica',
      'Puños y bajo de canalé de alta recuperación',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0057_d2a1e794.jpg',
    imageTransform: 'rotate-180',
    featuredTag: 'Insignia JSL',
  },
  {
    id: 'sudadera-off-negra',
    name: 'Sudadera Stencil OFF Negra',
    category: 'Sudaderas',
    color: 'Negro',
    subtitle: 'Gráfico dorsal en brocha · Cuello redondo clásico',
    description:
      'Sudadera crewneck negra con tipografía minimalista frontal y estampado gráfico OFF de alto contraste en la espalda. Silueta cómoda para combinar a diario.',
    details: [
      'Estampado frontal discreto y dorsal de gran formato',
      'Tejido de algodón suave con interior afelpado',
      'Vista frontal y trasera disponibles',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0073_52e6c36d.jpg',
    secondaryImage: '/assets/aistudio/IMG-20261215-WA0067_06c04248.jpg',
  },
  {
    id: 'sudadera-off-gris',
    name: 'Sudadera Stencil OFF Gris Piedra',
    category: 'Sudaderas',
    color: 'Gris Piedra',
    subtitle: 'Gráfico dorsal en tinta negra · Cuello redondo',
    description:
      'Versión en tono gris piedra con tipografía OFF en negro mate tanto en el pecho como en el gráfico artístico de la espalda. Tacto cálido y caída limpia.',
    details: [
      'Tono gris piedra fácil de combinar con marrones y negros',
      'Cuello redondo reforzado de canalé',
      'Vista frontal y trasera disponibles',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0060_700b771a.jpg',
    secondaryImage: '/assets/aistudio/IMG-20261215-WA0069_64670ce9.jpg',
  },
  {
    id: 'half-zip-nice-negro',
    name: 'Sudadera Half-Zip Nice NY Negra',
    category: 'Half-Zip',
    color: 'Negro',
    subtitle: 'Cuello alto con cremallera · Bandas blancas en manga',
    description:
      'Jersey deportivo de media cremallera con cuello alto estructurado, bordado tipográfico Nice New York en relieve blanco y franjas laterales a lo largo de las mangas.',
    details: [
      'Media cremallera frontal oculta en cuello alto',
      'Bordado frontal Nice New York de alta densidad',
      'Bandas dobles en hombros y mangas',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0058_9b7bfff6.jpg',
  },
  {
    id: 'half-zip-nice-blanco',
    name: 'Sudadera Half-Zip Nice NY Blanca',
    category: 'Half-Zip',
    color: 'Blanco Puro',
    subtitle: 'Cuello alto con cremallera · Bandas negras en manga',
    description:
      'Diseño limpio en blanco puro con líneas horizontales y bordado Nice New York en negro contraste. Bandas negras a lo largo de hombros y mangas para un look pulido.',
    details: [
      'Tejido estructurado en blanco luminoso',
      'Bordado negro de precisión en el pecho',
      'Cintura y puños elásticos ajustados',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0065_2787e703.jpg',
  },
  {
    id: 'half-zip-nice-arena',
    name: 'Sudadera Half-Zip Nice NY Arena',
    category: 'Half-Zip',
    color: 'Beige Arena',
    subtitle: 'Tono tierra cálido · Detalles en negro contraste',
    description:
      'Tono beige arena cálido inspirado en la paleta tierra de la marca, combinado con costuras y bordado Nice New York en negro intenso y bandas laterales en manga.',
    details: [
      'Color beige arena ideal para conjuntos en tonos marrón',
      'Cuello alto con media cremallera tono sobre tono',
      'Bordado en hilo negro con textura cordón',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/aistudio/IMG-20261215-WA0061_564fc0dd.jpg',
    featuredTag: 'Tono Tierra',
  },
];
