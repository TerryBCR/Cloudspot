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
      "Batería recargable USB-C con pantalla digital LED (99%) + 1 cartucho prellenado intercambiable de 10,000 puffs.",
    pricePen: 70,
    specs: [
      { label: "PUFFS", value: "10,000" },
      { label: "NICOTINA", value: "5%" },
      { label: "CARGA", value: "USB-C" },
      { label: "PANTALLA", value: "LED 99%" },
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
      "Pack completo listo para durar semanas: equipo Life Pod Eco II con pantalla digital + 2 cartuchos de 10K puffs en total.",
    pricePen: 105,
    compareAtPen: 115,
    specs: [
      { label: "PUFFS", value: "20,000 TOTAL" },
      { label: "NICOTINA", value: "5%" },
      { label: "INCLUYE", value: "KIT + 1 EXTRA" },
      { label: "CARGA", value: "USB-C" },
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
      "Cartucho magnético intercambiable compatible con batería Life Pod Eco II. Resistencia mesh para sabor limpio hasta el final.",
    pricePen: 45,
    specs: [
      { label: "PUFFS", value: "10,000" },
      { label: "NICOTINA", value: "5%" },
      { label: "RESISTENCIA", value: "MESH 1.0Ω" },
      { label: "COMPATIBLE", value: "ECO II" },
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
  { code: "01", title: "PANTALLA DIGITAL 99%", detail: "Lectura exacta de batería restante en tiempo real." },
  { code: "02", title: "SISTEMA ECO MODULAR", detail: "Conservas la batería y solo cambias el cartucho de 10K puffs." },
  { code: "03", title: "CARGA RÁPIDA USB-C", detail: "Recarga completa en menos de 40 minutos." },
  { code: "04", title: "RESISTENCIA MESH", detail: "Golpe de garganta parejo y sabor intenso en cada calada." },
];

export interface ReviewItem {
  id: string;
  author: string;
  productName: string;
  deliveryPlace: string;
  rating: number;
  comment: string;
  dateLabel: string;
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "@mateo.q",
    productName: "KIT LIFE POD ECO II",
    deliveryPlace: "Real Plaza Cusco",
    rating: 5,
    comment:
      "Coordiné por WhatsApp y me lo entregaron puntual en el Real Plaza. Sellado de fábrica, la pantallita del 99% está buenaza y el sabor Strawberry Ice dura bastante.",
    dateLabel: "CUSCO",
  },
  {
    id: "rev-2",
    author: "Valeria R.",
    productName: "KIT + 1 CARTUCHO ADICIONAL",
    deliveryPlace: "Por coordinación",
    rating: 5,
    comment:
      "Súper práctico el combo de S/ 105 porque ya te quedas con dos sabores. Pagué con Yape al recibirlo y cero problemas.",
    dateLabel: "CUSCO",
  },
  {
    id: "rev-3",
    author: "@diego_cusco",
    productName: "CARTUCHO LIFE POD ECO II 10K",
    deliveryPlace: "Real Plaza Cusco",
    rating: 5,
    comment:
      "Ya es mi segundo repuesto de Blue Razz Ice. Me gusta que no tengas que botar la batería cada vez, solo cambias el cartucho y listo.",
    dateLabel: "CUSCO",
  },
];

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
