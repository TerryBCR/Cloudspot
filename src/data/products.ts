export type ProductCategory = "kits" | "combos" | "cartuchos";

export interface ProductVariant {
  id: string;
  flavorName: string;
  colorHex: string;
  nicotinePct: string;
  puffs: string;
  stock: number;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  badge?: string;
  description: string;
  pricePen: number;
  compareAtPen?: number;
  specs: {
    label: string;
    value: string;
  }[];
  variants: ProductVariant[];
}

export const PRODUCTS: Product[] = [
  {
    id: "kit-life-pod-eco-ii",
    slug: "kit-life-pod-eco-ii",
    name: "KIT LIFE POD ECO II",
    category: "kits",
    badge: "MÁS VENDIDO",
    description:
      "Batería recargable de 650 mAh (USB-C) con pantalla LED digital, flujo de aire ajustable + 1 cartucho prellenado de 18 ml (10,000 puffs).",
    pricePen: 70,
    specs: [
      { label: "BATERÍA", value: "650 mAh" },
      { label: "PUFFS", value: "10,000" },
      { label: "NICOTINA", value: "5% (50MG)" },
      { label: "CARGA", value: "USB-C" },
    ],
    variants: [
      {
        id: "eco2-pink-berry",
        flavorName: "Strawberry Ice / Pink",
        colorHex: "#E60067",
        nicotinePct: "5%",
        puffs: "10K",
        stock: 14,
        image: "/images/product-eco2-pink.jpg",
      },
      {
        id: "eco2-red-apple",
        flavorName: "Double Apple / Red",
        colorHex: "#D92B2B",
        nicotinePct: "5%",
        puffs: "10K",
        stock: 9,
        image: "/images/product-eco2-red.jpg",
      },
    ],
  },
  {
    id: "combo-life-pod-eco-ii-extra",
    slug: "combo-life-pod-eco-ii-extra",
    name: "KIT LIFE POD ECO II + 1 CARTUCHO ADICIONAL",
    category: "combos",
    badge: "AHORRA S/ 10",
    description:
      "Pack completo: equipo Life Pod Eco II (650 mAh, pantalla LED y flujo de aire ajustable) + 2 cartuchos de 18 ml (20K puffs en total).",
    pricePen: 105,
    compareAtPen: 115,
    specs: [
      { label: "PUFFS", value: "20,000 TOTAL" },
      { label: "BATERÍA", value: "650 mAh" },
      { label: "LÍQUIDO", value: "18 ML C/U" },
      { label: "NICOTINA", value: "5% (50MG)" },
    ],
    variants: [
      {
        id: "combo-pink-blue",
        flavorName: "Pink Berry + Blue Razz Ice",
        colorHex: "#0095D9",
        nicotinePct: "5%",
        puffs: "20K",
        stock: 8,
        image: "/images/product-eco2-combo.jpg",
      },
      {
        id: "combo-apple-mint",
        flavorName: "Double Apple + Cool Mint",
        colorHex: "#16A34A",
        nicotinePct: "5%",
        puffs: "20K",
        stock: 6,
        image: "/images/product-eco2-combo.jpg",
      },
    ],
  },
  {
    id: "cartucho-life-pod-eco-ii-10k",
    slug: "cartucho-life-pod-eco-ii-10k",
    name: "CARTUCHO LIFE POD ECO II 10K",
    category: "cartuchos",
    badge: "REPUESTO",
    description:
      "Cartucho magnético intercambiable de 18 ml compatible con batería Life Pod Eco II. Tecnología Dual Mesh para sabor limpio hasta el final.",
    pricePen: 45,
    specs: [
      { label: "PUFFS", value: "10,000" },
      { label: "LÍQUIDO", value: "18 ML" },
      { label: "RESISTENCIA", value: "DUAL MESH" },
      { label: "NICOTINA", value: "5% (50MG)" },
    ],
    variants: [
      {
        id: "cart-blue-razz",
        flavorName: "Blue Razz Ice",
        colorHex: "#0095D9",
        nicotinePct: "5%",
        puffs: "10K",
        stock: 20,
        image: "/images/product-eco2-combo.jpg",
      },
      {
        id: "cart-watermelon",
        flavorName: "Watermelon Ice",
        colorHex: "#E60067",
        nicotinePct: "5%",
        puffs: "10K",
        stock: 12,
        image: "/images/product-eco2-pink.jpg",
      },
      {
        id: "cart-double-apple",
        flavorName: "Double Apple",
        colorHex: "#D92B2B",
        nicotinePct: "5%",
        puffs: "10K",
        stock: 11,
        image: "/images/product-eco2-red.jpg",
      },
    ],
  },
];

export const TECH_SPECS = [
  { code: "01", title: "BATERÍA 650 mAh + USB-C", detail: "Carga rápida por puerto Tipo-C con pantalla LED digital que marca el porcentaje exacto." },
  { code: "02", title: "CARTUCHOS 18 ML / 10K PUFFS", detail: "Conservas la batería y solo cambias el cartucho magnético con 5% (50 mg) de nicotina." },
  { code: "03", title: "RESISTENCIA DUAL MESH", detail: "Doble malla (~0.8 Ω) para una calada pareja y sabor intenso de principio a fin." },
  { code: "04", title: "FLUJO DE AIRE AJUSTABLE", detail: "Control inferior para regular la entrada de aire según tu estilo de calada." },
];

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  dateLabel: string;
}

export const INITIAL_REVIEWS: ReviewItem[] = [];

export const FAQ_ITEMS = [
  {
    q: "¿Cómo hago mi pedido en Cloudspot?",
    a: "Agrega tus kits o cartuchos al carrito, elige tu punto de entrega en Cusco y método de pago, y presiona confirmar. Se abrirá WhatsApp automáticamente con tu pedido listo para coordinar.",
  },
  {
    q: "¿Dónde y cómo hacen las entregas?",
    a: "Entregamos únicamente en Cusco: en el Real Plaza Cusco o en otro punto por coordinación directa vía WhatsApp. No realizamos envíos fuera de Cusco.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Aceptamos pago contraentrega, Yape y Plin. Tanto Yape como Plin se coordinan directamente por nuestro WhatsApp.",
  },
  {
    q: "¿Los productos son originales y sellados?",
    a: "Sí. Todos los equipos y cartuchos Life Pod Eco II vienen sellados de fábrica con código de autenticidad verificable.",
  },
];
