// Placeholder menu — Dilla Restaurant has no published menu online.
// Replace with real data when available.

export type MenuCategory =
  | "rice"
  | "noodles"
  | "roti"
  | "sides"
  | "drinks"
  | "desserts";

export type MenuTag =
  | "Best Seller"
  | "Chef's Pick"
  | "Halal"
  | "Spicy"
  | "Vegetarian"
  | "Signature";

export interface MenuItem {
  id: string;
  name: string;
  nameMy?: string;
  description: string;
  price: number;
  category: MenuCategory;
  tags: MenuTag[];
  image: string;
  isAvailable: boolean;
}

export interface MenuCategory_ {
  id: MenuCategory;
  label: string;
  emoji: string;
}

export const MENU_CATEGORIES: MenuCategory_[] = [
  { id: "rice", label: "Rice Dishes", emoji: "🍚" },
  { id: "noodles", label: "Noodles", emoji: "🍜" },
  { id: "roti", label: "Roti & Breads", emoji: "🫓" },
  { id: "sides", label: "Sides & Snacks", emoji: "🍢" },
  { id: "drinks", label: "Drinks", emoji: "🧋" },
  { id: "desserts", label: "Desserts", emoji: "🍮" },
];

export const MENU_ITEMS: MenuItem[] = [
  // ── Rice Dishes ──────────────────────────────────────────────────────────
  {
    id: "nasi-lemak-ayam",
    name: "Nasi Lemak Ayam Goreng",
    nameMy: "نسي لمق",
    description:
      "Fragrant coconut rice with crispy fried chicken, sambal, cucumber, and anchovies. Our all-day bestseller.",
    price: 8.0,
    category: "rice",
    tags: ["Best Seller", "Halal", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "nasi-campur",
    name: "Nasi Campur",
    description:
      "Steamed white rice with your choice of lauk — mix and match curries, stir-fries, and sides from the counter.",
    price: 9.0,
    category: "rice",
    tags: ["Chef's Pick", "Halal"],
    image:
      "https://images.unsplash.com/photo-1551887196-72e32bfc7bf3?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "nasi-goreng-kampung",
    name: "Nasi Goreng Kampung",
    description:
      "Village-style wok-fried rice with anchovies, kangkung, egg, and dark soy. Bold, smoky, and satisfying.",
    price: 7.0,
    category: "rice",
    tags: ["Best Seller", "Halal", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "nasi-goreng-biasa",
    name: "Nasi Goreng Biasa",
    description:
      "Classic fried rice with egg, soy sauce, and vegetables. Simple, reliable, and always hits the spot.",
    price: 6.0,
    category: "rice",
    tags: ["Halal", "Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },

  // ── Noodles ───────────────────────────────────────────────────────────────
  {
    id: "mee-goreng-mamak",
    name: "Mee Goreng Mamak",
    description:
      "Stir-fried yellow noodles in tangy tomato-based sauce with tofu, bean sprouts, potato, and a runny egg.",
    price: 7.0,
    category: "noodles",
    tags: ["Best Seller", "Halal", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "char-kuey-teow",
    name: "Char Kuey Teow",
    description:
      "Wok-hei flat rice noodles stir-fried with egg, bean sprouts, chives, and dark sweet soy. Smoky and addictive.",
    price: 8.0,
    category: "noodles",
    tags: ["Chef's Pick", "Halal"],
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "maggi-goreng",
    name: "Maggi Goreng",
    description:
      "Late-night legend — fried instant noodles with egg, sardines, and chili paste. The 2 AM special.",
    price: 6.0,
    category: "noodles",
    tags: ["Best Seller", "Halal", "Spicy", "Signature"],
    image:
      "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "mee-sup",
    name: "Mee Sup",
    description:
      "Clear-broth noodle soup with sliced beef, fried shallots, and herbs. Comforting at any hour.",
    price: 7.5,
    category: "noodles",
    tags: ["Halal"],
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },

  // ── Roti & Breads ─────────────────────────────────────────────────────────
  {
    id: "roti-canai",
    name: "Roti Canai",
    description:
      "Flaky layered flatbread served with dhal curry and sambal. The quintessential mamak breakfast.",
    price: 1.8,
    category: "roti",
    tags: ["Best Seller", "Halal", "Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "roti-telur",
    name: "Roti Telur",
    description:
      "Egg-stuffed roti canai, crispy on the outside and fluffy within. Great for breakfast or a quick snack.",
    price: 2.5,
    category: "roti",
    tags: ["Halal"],
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "roti-tisu",
    name: "Roti Tisu",
    description:
      "Paper-thin crispy cone roti, drizzled with condensed milk and sugar. A mamak showstopper.",
    price: 5.0,
    category: "roti",
    tags: ["Chef's Pick", "Halal", "Signature"],
    image:
      "https://images.unsplash.com/photo-1484723091739-30988aa32e44?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "roti-bawang",
    name: "Roti Bawang",
    description:
      "Onion roti — canai dough stuffed with caramelised onion and green chili. Savory, aromatic, and filling.",
    price: 2.2,
    category: "roti",
    tags: ["Halal", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1628294895950-9805252327bc?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },

  // ── Sides & Snacks ────────────────────────────────────────────────────────
  {
    id: "cucur-udang",
    name: "Cucur Udang",
    description:
      "Prawn fritters with bean sprouts and chili dipping sauce. Crispy, golden, and impossible to stop at one.",
    price: 4.0,
    category: "sides",
    tags: ["Best Seller", "Halal"],
    image:
      "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "karipap",
    name: "Karipap (2pc)",
    description:
      "Curry puffs with spiced potato and chicken filling. Flaky pastry, bold filling. A classic Malay kuih.",
    price: 2.5,
    category: "sides",
    tags: ["Halal", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "ikan-bilis-sambal",
    name: "Ikan Bilis Sambal",
    description:
      "Crispy fried anchovies tossed in house-made sambal. A spicy, punchy side that pairs with everything.",
    price: 3.0,
    category: "sides",
    tags: ["Halal", "Spicy"],
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99eb4b951?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "telur-dadar",
    name: "Telur Dadar",
    description:
      "Simple Malaysian omelette with shallots and chili. Soft inside, slightly crisp at the edges.",
    price: 2.5,
    category: "sides",
    tags: ["Halal", "Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },

  // ── Drinks ────────────────────────────────────────────────────────────────
  {
    id: "teh-tarik",
    name: "Teh Tarik",
    description:
      "Malaysia's beloved pulled milk tea — frothy, rich, and sweetened just right. Hot or iced.",
    price: 2.2,
    category: "drinks",
    tags: ["Best Seller", "Halal"],
    image:
      "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "teh-o-ais-limau",
    name: "Teh O Ais Limau",
    description:
      "Iced black tea with fresh lime — refreshingly tart, lightly sweet, and perfect with any meal.",
    price: 2.8,
    category: "drinks",
    tags: ["Halal", "Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "kopi-o",
    name: "Kopi O",
    description:
      "Traditional black kopitiam coffee, brewed strong and served with a touch of sugar. Bold and unapologetic.",
    price: 2.0,
    category: "drinks",
    tags: ["Halal"],
    image:
      "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "milo-ais",
    name: "Milo Ais",
    description:
      "Iced Milo with condensed milk, thick and chocolatey. Malaysia's favourite chocolate malt drink.",
    price: 3.0,
    category: "drinks",
    tags: ["Best Seller", "Halal"],
    image:
      "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "air-bandung",
    name: "Air Bandung",
    description:
      "Rose syrup with evaporated milk — sweet, floral pink, and completely nostalgic.",
    price: 2.5,
    category: "drinks",
    tags: ["Halal"],
    image:
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "air-suam",
    name: "Air Suam / Air Kosong",
    description: "Warm or cold plain water.",
    price: 0.5,
    category: "drinks",
    tags: ["Halal"],
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },

  // ── Desserts ──────────────────────────────────────────────────────────────
  {
    id: "cendol",
    name: "Cendol",
    description:
      "Shaved ice dessert with green pandan jelly noodles, coconut milk, and gula Melaka. Icy cold, rich, and tropical.",
    price: 4.0,
    category: "desserts",
    tags: ["Best Seller", "Halal", "Vegetarian", "Chef's Pick"],
    image:
      "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "kuih-muih",
    name: "Kuih-Muih (per pc)",
    description:
      "Selection of daily traditional Malay kuih — pandan layer cake, onde-onde, kuih dadar, or seri muka. Ask about today's selection.",
    price: 1.5,
    category: "desserts",
    tags: ["Halal", "Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    id: "ais-kacang",
    name: "Ais Kacang",
    description:
      "ABC — shaved ice mountain loaded with red bean, sweet corn, grass jelly, and coloured syrups.",
    price: 4.5,
    category: "desserts",
    tags: ["Halal", "Vegetarian"],
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80&auto=format&fit=crop",
    isAvailable: true,
  },
];

export const CROWD_FAVOURITES: string[] = [
  "nasi-lemak-ayam",
  "mee-goreng-mamak",
  "roti-tisu",
  "maggi-goreng",
  "teh-tarik",
  "cendol",
  "char-kuey-teow",
  "cucur-udang",
];

export function getItemsByCategory(category: MenuCategory): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.category === category);
}

export function getItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getCrowdFavourites(): MenuItem[] {
  return CROWD_FAVOURITES.map((id) => getItemById(id)).filter(
    (item): item is MenuItem => item !== undefined
  );
}
