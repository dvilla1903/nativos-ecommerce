export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  price: number;
  description: string;
  shortDescription: string;
  image: string;
  gallery: string[];
  color: string;
  bgColor: string;
  lightBgColor: string;
  benefits: string[];
  nutritionalInfo: {
    calories: string;
    vitaminC: string;
    fiber: string;
    sugar: string;
  };
  origin: string;
  weight: string;
  category: string;
  featured: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "araza",
    name: "Pulpa de Arazá",
    shortName: "Arazá",
    price: 28000,
    description:
      "Descubre el sabor exótico del Arazá amazónico en su forma más pura. Nuestra pulpa de Arazá es procesada en frío para conservar todas sus propiedades nutricionales, vitaminas y antioxidantes naturales. Ideal para jugos, smoothies, postres y cócteles.",
    shortDescription: "Sabor exótico amazónico rico en vitamina C",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/Araza-300x300.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/Araza-300x300.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#F59E0B",
    bgColor: "#FEF3C7",
    lightBgColor: "#FFFBEB",
    benefits: [
      "Alto contenido en vitamina C",
      "Poderoso antioxidante natural",
      "Fortalece el sistema inmune",
      "Mejora la digestión",
    ],
    nutritionalInfo: {
      calories: "35 kcal",
      vitaminC: "74mg",
      fiber: "2.6g",
      sugar: "4.2g",
    },
    origin: "Amazonía colombiana",
    weight: "1kg",
    category: "Exóticas",
    featured: true,
    badge: "Más vendida",
  },
  {
    id: "2",
    slug: "borojo",
    name: "Pulpa de Borojó",
    shortName: "Borojó",
    price: 25000,
    description:
      "El Borojó, conocido como la fruta del amor del Pacífico colombiano, es famoso por su alto contenido energético y sus propiedades afrodisíacas naturales. Nuestra pulpa conserva todo el poder nutritivo de esta fruta única, perfecta para batidos energéticos.",
    shortDescription: "Energía natural del Pacífico colombiano",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/Borojo-300x300.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/Borojo-300x300.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#92400E",
    bgColor: "#FDE68A",
    lightBgColor: "#FEF9C3",
    benefits: [
      "Alto contenido energético",
      "Rico en fósforo y aminoácidos",
      "Mejora el rendimiento físico",
      "Propiedades afrodisíacas naturales",
    ],
    nutritionalInfo: {
      calories: "93 kcal",
      vitaminC: "3mg",
      fiber: "8.3g",
      sugar: "12.1g",
    },
    origin: "Pacífico colombiano",
    weight: "1kg",
    category: "Exóticas",
    featured: true,
    badge: "Energizante",
  },
  {
    id: "3",
    slug: "copoazu",
    name: "Pulpa de Copoazú",
    shortName: "Copoazú",
    price: 28000,
    description:
      "El Copoazú es una joya de la Amazonía, primo del cacao pero con un sabor tropical único e inconfundible. Nuestra pulpa 100% natural es ideal para crear jugos refrescantes, helados artesanales y postres gourmet con un toque amazónico.",
    shortDescription: "Joya amazónica, primo del cacao",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/Copoazu-300x300.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/Copoazu-300x300.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#D97706",
    bgColor: "#FEF3C7",
    lightBgColor: "#FFFBEB",
    benefits: [
      "Rico en antioxidantes",
      "Fuente de vitaminas B1, B2 y C",
      "Apoya la salud cardiovascular",
      "Sabor tropical único",
    ],
    nutritionalInfo: {
      calories: "49 kcal",
      vitaminC: "26mg",
      fiber: "2.1g",
      sugar: "7.8g",
    },
    origin: "Amazonía colombiana",
    weight: "1kg",
    category: "Exóticas",
    featured: true,
    badge: "Premium",
  },
  {
    id: "4",
    slug: "frutos-rojos",
    name: "Pulpa de Frutos Rojos",
    shortName: "Frutos Rojos",
    price: 14000,
    description:
      "Una mezcla perfectamente balanceada de las mejores frutas rojas: fresas, moras y arándanos. Nuestra pulpa de Frutos Rojos combina lo mejor de cada baya para ofrecerte un concentrado de antioxidantes, vitaminas y un sabor irresistible.",
    shortDescription: "Mix de fresas, moras y arándanos",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/Frutos-Rojos-300x300.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/Frutos-Rojos-300x300.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#DC2626",
    bgColor: "#FEE2E2",
    lightBgColor: "#FEF2F2",
    benefits: [
      "Altísimo en antioxidantes",
      "Rica en vitamina C y K",
      "Protege la salud cardiovascular",
      "Mejora la salud de la piel",
    ],
    nutritionalInfo: {
      calories: "43 kcal",
      vitaminC: "58mg",
      fiber: "3.5g",
      sugar: "6.1g",
    },
    origin: "Cultivos colombianos",
    weight: "1kg",
    category: "Clásicas",
    featured: true,
    badge: "Popular",
  },
  {
    id: "5",
    slug: "mora",
    name: "Pulpa de Mora",
    shortName: "Mora",
    price: 14000,
    description:
      "La mora colombiana en su máxima expresión. Nuestra pulpa de mora conserva el sabor intenso y ligeramente ácido que la hace perfecta para jugos, mermeladas, salsas y postres. Un clásico que nunca falla, lleno de vitaminas y minerales esenciales.",
    shortDescription: "Clásica colombiana llena de vitaminas",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/Mora-300x300.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/Mora-300x300.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#7C3AED",
    bgColor: "#EDE9FE",
    lightBgColor: "#F5F3FF",
    benefits: [
      "Rica en vitamina C y E",
      "Alto contenido de fibra",
      "Fortalece huesos y dientes",
      "Propiedades antiinflamatorias",
    ],
    nutritionalInfo: {
      calories: "37 kcal",
      vitaminC: "15mg",
      fiber: "4.6g",
      sugar: "5.4g",
    },
    origin: "Andes colombianos",
    weight: "1kg",
    category: "Clásicas",
    featured: true,
  },
  {
    id: "6",
    slug: "mango",
    name: "Pulpa de Mango",
    shortName: "Mango",
    price: 14000,
    description:
      "El rey de las frutas tropicales ahora en pulpa 100% natural. Nuestro mango seleccionado ofrece un sabor dulce y aromático incomparable. Perfecto para jugos, smoothies tropicales, helados y salsas exóticas.",
    shortDescription: "El rey de las frutas tropicales",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/pulpamango.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/pulpamango.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#EA580C",
    bgColor: "#FFEDD5",
    lightBgColor: "#FFF7ED",
    benefits: [
      "Rico en vitamina A y C",
      "Mejora la salud ocular",
      "Fortalece el sistema inmune",
      "Favorece la digestión",
    ],
    nutritionalInfo: {
      calories: "60 kcal",
      vitaminC: "36mg",
      fiber: "1.6g",
      sugar: "13.7g",
    },
    origin: "Valle del Cauca",
    weight: "1kg",
    category: "Clásicas",
    featured: false,
  },
  {
    id: "7",
    slug: "fresa",
    name: "Pulpa de Fresa",
    shortName: "Fresa",
    price: 14000,
    description:
      "Fresas seleccionadas de los mejores cultivos colombianos, procesadas para conservar su dulzura natural y aroma inconfundible. Ideal para batidos, postres, mermeladas y todo tipo de preparaciones dulces y refrescantes.",
    shortDescription: "Dulzura natural y aroma inconfundible",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/fresa-1.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/fresa-1.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#E11D48",
    bgColor: "#FFE4E6",
    lightBgColor: "#FFF1F2",
    benefits: [
      "Alta en vitamina C",
      "Antioxidante natural",
      "Mejora la salud de la piel",
      "Baja en calorías",
    ],
    nutritionalInfo: {
      calories: "32 kcal",
      vitaminC: "59mg",
      fiber: "2.0g",
      sugar: "4.9g",
    },
    origin: "Cundinamarca",
    weight: "1kg",
    category: "Clásicas",
    featured: false,
  },
  {
    id: "8",
    slug: "camu-camu",
    name: "Pulpa de Camu Camu",
    shortName: "Camu Camu",
    price: 28000,
    description:
      "El Camu Camu es el campeón mundial en contenido de vitamina C, con hasta 60 veces más que una naranja. Nuestra pulpa amazónica es un superalimento natural que fortalece tu sistema inmune como ningún otro fruto puede hacerlo.",
    shortDescription: "Superalimento con 60x más vitamina C",
    image: "https://pulpasnativos.com/wp-content/uploads/2025/07/camucamu.png",
    gallery: [
      "https://pulpasnativos.com/wp-content/uploads/2025/07/camucamu.png",
      "https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg",
    ],
    color: "#BE185D",
    bgColor: "#FCE7F3",
    lightBgColor: "#FDF2F8",
    benefits: [
      "60x más vitamina C que naranja",
      "Superalimento amazónico",
      "Potente antiinflamatorio",
      "Mejora la salud cerebral",
    ],
    nutritionalInfo: {
      calories: "17 kcal",
      vitaminC: "2800mg",
      fiber: "1.1g",
      sugar: "1.2g",
    },
    origin: "Amazonía colombiana",
    weight: "1kg",
    category: "Superalimentos",
    featured: true,
    badge: "Superalimento",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function getDiscountedPrice(price: number, quantity: number): number {
  if (quantity >= 18) return Math.round(price * 0.8);
  if (quantity >= 12) return Math.round(price * 0.85);
  if (quantity >= 6) return price;
  return price;
}

export function getDiscountLabel(quantity: number): string {
  if (quantity >= 18) return "20% OFF";
  if (quantity >= 12) return "15% OFF";
  return "";
}
