export type ProductCategory = 'Todos' | 'Abrigos' | 'Half-Zip' | 'Sudaderas';

export type ProductSize = 'S' | 'M' | 'L' | 'XL';

export type PhotoViewMode = 'model' | 'garment';

export interface ProductPhoto {
  id: string;
  label: string;
  shortLabel: string;
  src: string;
  mode: PhotoViewMode;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Todos'>;
  color: string;
  subtitle: string;
  description: string;
  details: string[];
  sizes: ProductSize[];
  photos: ProductPhoto[];
  featuredTag?: string;
}

export const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261128-WA2318_1__7d095969.jpg';
export const WHATSAPP_NUMBER_DISPLAY = '+34 613 58 72 55';
export const WHATSAPP_NUMBER_RAW = '34613587255';

export function getAbsoluteAssetUrl(assetPath: string): string {
  if (typeof window === 'undefined') return assetPath;
  if (assetPath.startsWith('http://') || assetPath.startsWith('https://')) {
    return assetPath;
  }
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${window.location.origin}${normalized}`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encoded}`;
}

export async function shareWithPhotos(
  photos: { src: string; filename: string }[],
  text: string
): Promise<'shared' | 'unsupported' | 'cancelled'> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return 'unsupported';
  }

  try {
    const files: File[] = [];
    for (const item of photos) {
      const response = await fetch(item.src);
      if (!response.ok) continue;
      const blob = await response.blob();
      const type = blob.type || 'image/jpeg';
      files.push(new File([blob], item.filename, { type }));
    }

    if (
      files.length > 0 &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files })
    ) {
      await navigator.share({ files, text });
      return 'shared';
    }

    return 'unsupported';
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return 'cancelled';
    }
    return 'unsupported';
  }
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
      'Bolsillos laterales profundos y bolsillo con parche en manga',
      'Acabado mate suave en tono blanco marfil',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/IMG-20261215-WA0096_b2600791.jpg',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/IMG-20261216-WA0019_69602805.jpg',
        mode: 'garment',
      },
    ],
    featuredTag: 'Nuevo',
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
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/IMG-20261216-WA0024_707eee95.jpg',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/IMG-20261216-WA0023_5ec1bd83.jpg',
        mode: 'garment',
      },
    ],
    featuredTag: 'Nuevo',
  },
  {
    id: 'bomber-piel-negra',
    name: 'Cazadora Bomber Efecto Piel',
    category: 'Abrigos',
    color: 'Negro Satinado',
    subtitle: 'Acabado cuero sintético · Cuello y puños acanalados',
    description:
      'Bomber atemporal en efecto piel negra con brillo satinado sutil, cuello bomber clásico, puños y cintura de canalé elástico. Bolsillos frontales inclinados con cremallera metálica.',
    details: [
      'Exterior efecto piel flexible de tacto suave',
      'Cremallera central y bolsillos laterales con cierre metálico',
      'Cuello, puños y bajo elásticos de alta sujeción',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/file_00000000d5c881f58c6c484230cc655c_c049e68b.png',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/file_00000000e38881f5b7ffea5c998f6458_ef8a3837.png',
        mode: 'garment',
      },
    ],
    featuredTag: 'Destacado',
  },
  {
    id: 'hoodie-jsl-negra',
    name: 'Sudadera Signature JSL Negra',
    category: 'Sudaderas',
    color: 'Negro Profundo',
    subtitle: 'Monograma JSL blanco · Algodón grueso con capucha',
    description:
      'La sudadera con capucha insignia de la marca JSL. Confeccionada en felpa pesada negra con el monograma oficial JSL en blanco nítido al pecho y bolsillo canguro frontal.',
    details: [
      'Emblema oficial JSL en contraste blanco',
      'Capucha doble capa con cordones de puntera metálica',
      'Puños y bajo de canalé de alta recuperación',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/IMG-20261216-WA0027_21e326d4.jpg',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/IMG-20261216-WA0028_9b6d66ee.jpg',
        mode: 'garment',
      },
    ],
    featuredTag: 'Insignia JSL',
  },
  {
    id: 'hoodie-jsl-blanca',
    name: 'Sudadera Signature JSL Blanca',
    category: 'Sudaderas',
    color: 'Blanco Puro',
    subtitle: 'Monograma JSL negro · Algodón grueso con capucha',
    description:
      'Edición en blanco puro con capucha estructurada y el monograma oficial JSL en negro intenso en el centro del pecho. Tacto suave con bolsillo canguro clásico.',
    details: [
      'Emblema oficial JSL en contraste negro',
      'Algodón grueso luminoso con interior cálido',
      'Capucha con cordones blancos y punteras metálicas',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/IMG-20261216-WA0034_bf6ed714.jpg',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/IMG-20261216-WA0035_b872c9d9.jpg',
        mode: 'garment',
      },
    ],
    featuredTag: 'Insignia JSL',
  },
  {
    id: 'half-zip-nice-arena',
    name: 'Sudadera Half-Zip Nice NY Arena',
    category: 'Half-Zip',
    color: 'Beige Arena',
    subtitle: 'Tono tierra cálido · Bandas negras y blancas en manga',
    description:
      'Jersey estructurado de media cremallera en tono beige arena cálido con cuello alto, bordado Nice New York en hilo negro y doble franja en hombros y mangas.',
    details: [
      'Media cremallera frontal integrada en cuello alto',
      'Bordado Nice New York de alta densidad en el pecho',
      'Bandas laterales bicolores en negro y blanco',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/file_000000003b9c81f5a8c7840d6605cc6a_410fb474.png',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/file_000000006a6481f58f81c6a7f303545e_172701da.png',
        mode: 'garment',
      },
    ],
    featuredTag: 'Tono Tierra',
  },
  {
    id: 'half-zip-nice-negra',
    name: 'Sudadera Half-Zip Nice NY Negra',
    category: 'Half-Zip',
    color: 'Negro',
    subtitle: 'Cuello alto con cremallera · Bandas blancas en manga',
    description:
      'Diseño urbano en negro intenso con media cremallera en el cuello, líneas horizontales en el pecho y bordado Nice New York en blanco nítido con bandas laterales en manga.',
    details: [
      'Media cremallera metálica oculta en cuello alto',
      'Bordado frontal Nice New York en contraste blanco',
      'Bandas blancas continuas de hombro a puño',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/file_000000000d0481f5923932d7fbf8e072_096a6873.png',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/file_000000004bac81f5b8f275493bfe6d49_a6d413fc.png',
        mode: 'garment',
      },
    ],
  },
  {
    id: 'sudadera-off-negra',
    name: 'Sudadera Stencil OFF Negra',
    category: 'Sudaderas',
    color: 'Negro Profundo',
    subtitle: 'Frente minimalista y gráfico dorsal OFF · Algodón grueso',
    description:
      'Sudadera de cuello redondo en negro profundo con tipografía stencil OFF en el pecho y estampado gráfico OFF en brocha blanca de gran formato en la espalda.',
    details: [
      'Algodón suave de alto gramaje con interior confortable',
      'Doble diseño: frente discreto y espalda con gráfico OFF',
      'Cuello, puños y cintura de canalé reforzado',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'Modelo frente',
        shortLabel: 'Mod. frente',
        src: '/assets/aistudio/file_0000000044e481f58cfd0a99bf0ed197_6fdae13d.png',
        mode: 'model',
      },
      {
        id: 'model-back',
        label: 'Modelo espalda',
        shortLabel: 'Mod. espalda',
        src: '/assets/aistudio/file_00000000126481f599c7d580c1277207_de791830.png',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Prenda frente',
        shortLabel: 'Pr. frente',
        src: '/assets/aistudio/file_0000000066d481f5ab775bc8116e56f2_b9a140da.png',
        mode: 'garment',
      },
      {
        id: 'garment-back',
        label: 'Prenda espalda',
        shortLabel: 'Pr. espalda',
        src: '/assets/aistudio/file_00000000c0d481f5bea73b67e96d8a1b_9cd3c1ba.png',
        mode: 'garment',
      },
    ],
    featuredTag: 'Frente y Espalda',
  },
  {
    id: 'sudadera-off-blanca',
    name: 'Sudadera Stencil OFF Blanca',
    category: 'Sudaderas',
    color: 'Blanco Puro',
    subtitle: 'Frente limpio y gráfico dorsal negro · Algodón grueso',
    description:
      'Versión en blanco puro con tipografía stencil OFF negra al frente y estampado artístico OFF en la espalda en tinta negra de alto contraste.',
    details: [
      'Algodón estructurado en blanco luminoso',
      'Frente minimalista OFF y gran gráfico dorsal negro',
      'Cuello, puños y cintura de canalé elástico',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-back',
        label: 'Modelo espalda',
        shortLabel: 'Espalda',
        src: '/assets/aistudio/file_00000000c7d081f5ae283dc7fa3ad10f_3f2ff13a.png',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Prenda frente',
        shortLabel: 'Frente',
        src: '/assets/aistudio/file_00000000d33481f5aa1bc040ce369966_0a64859b.png',
        mode: 'garment',
      },
    ],
  },
  {
    id: 'sudadera-off-gris',
    name: 'Sudadera Stencil OFF Gris Piedra',
    category: 'Sudaderas',
    color: 'Gris Jaspeado',
    subtitle: 'Tipografía stencil negra · Cuello redondo clásico',
    description:
      'Sudadera crewneck en gris jaspeado suave con tipografía OFF en negro mate al centro del pecho. Tejido cálido con caída estructurada para uso diario.',
    details: [
      'Tono gris jaspeado fácil de combinar con tonos marrón y negro',
      'Estampado OFF frontal en negro contraste',
      'Puños y bajo acanalados de gran durabilidad',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    photos: [
      {
        id: 'model-front',
        label: 'En modelo',
        shortLabel: 'Modelo',
        src: '/assets/aistudio/file_00000000e3c081f582e5034686a849d8_8b8acf27.png',
        mode: 'model',
      },
      {
        id: 'garment-front',
        label: 'Solo prenda',
        shortLabel: 'Prenda',
        src: '/assets/aistudio/file_00000000d5e481f5bced8a23ef89bbb5_17dad6db.png',
        mode: 'garment',
      },
    ],
  },
];
