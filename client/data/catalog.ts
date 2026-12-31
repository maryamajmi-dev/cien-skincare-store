const asset = (id: string, width = 664) =>
  `https://api.builder.io/api/v1/image/assets/TEMP/${id}?width=${width}`;

export interface Product {
  id: string;
  name: string;
  description: string;
  size: string;
  price: number;
  image: string;
  badge?: string;
}

const product = (
  id: string,
  name: string,
  description: string,
  size: string,
  price: number,
  image: string,
  badge?: string,
): Product => ({ id, name, description, size, price, image: asset(image), badge });

export const parsleyProducts: Product[] = [
  product("lucent-facial-concentrate", "Lucent Facial Concentrate", "A Vitamin C-rich layering serum", "60 ml", 94, "47ce05388adccb73dc8af42fb5187cb88d0c4937", "Bestseller"),
  product("cellular-protection-hand-cream", "Cellular Protection Hand Cream", "hand cream with sunscreen SPF10", "50 ml", 22, "209327fc592a0f27f67f0920196b22e0fe950472", "Bestseller"),
  product("gentle-balancing-toner", "Gentle Balancing Toner", "Balancing Toner", "200 ml", 32, "6567872a4a4fcd7bb7f8e9735bf5af492182b9dc"),
  product("sublime-night-masque", "Sublime Replenishing Night Masque", "Overnight redeemer with Vitamins B", "60 ml", 100, "c38fe08b990404216a375c8dd10b25b7ae824bd4"),
];

export const radianceProducts: Product[] = [
  product("micellar-cleansing-water", "Pure Micellar Cleansing Water", "Gentle micellar water", "200 ml", 32, "7a732e3065139b85a648bd4f3c9f3828e155d207"),
  product("essential-kit", "The Essential Kit", "Essentials for every skincare routine", "265 ml", 124, "b4eb2addde92ebadc0b43f39a8f219795b8b12b8"),
  product("reverence-hand-balm", "Reverence Aromatique Hand Balm", "Citrus, woody and herbaceous aroma", "75 ml", 25, "91ddaebc4536f3a644c9dd85228094bb9048446a", "Bestseller"),
  product("classic-skin-care-kit", "Classic Skin Care Kit", "A replenishing ensemble for dry skin", "300 ml", 85, "4ca3db13a19ebed5d0cc892a3b65066cbf24034c"),
];

export const extendedProducts: Product[] = [
  product("ultra-hydration-serum", "Ultra Hydration Serum", "Moisturising power serum", "30 ml", 75, "47ce05388adccb73dc8af42fb5187cb88d0c4937", "Bestseller"),
  product("cleansing-oil", "Cleansing Oil", "Liberates the skin of grime and make up", "60 ml", 45, "6567872a4a4fcd7bb7f8e9735bf5af492182b9dc"),
  product("intense-energizing-serum", "Intense Energizing Serum", "Power serum for tired and pale skin", "60 ml", 80, "47ce05388adccb73dc8af42fb5187cb88d0c4937"),
  product("extra-sensitive-calming-serum", "Extra Sensitive Calming Serum", "Soothing and balancing serum", "60 ml", 80, "209327fc592a0f27f67f0920196b22e0fe950472"),
];

export const allProducts = [...parsleyProducts, ...radianceProducts, ...extendedProducts];

export const journalPosts = [
  { id: "mineral-vs-chemical-sunscreens", category: "Skin Concierge", title: "Distinguishing Mineral Sunscreens from Chemical Sunscreens", image: asset("7a79aee83d06c7726302e75344688647dab26790") },
  { id: "skincare-when-traveling", category: "Skin Concierge", title: "The Right Skincare When Traveling", image: asset("1c13fa3f2cdbb0422fd803d3c6fb130c366cf750") },
  { id: "top-10-sunscreens-2024", category: "Knowledge Treasures", title: "Top 10 Sunscreens in 2024", image: asset("2f361d87654e058e607825a43a467e5e689a5656") },
  { id: "art-of-well-aging", category: "Knowledge Treasures", title: "Mastering The Art Of Well Aging", image: asset("626b3a666d3bfc483c77e954bdaec1a836b7260c") },
];

export const heroImage = asset("f0f6810150d6cf06a240c4fd709d909dca157286", 2800);
export const solutionsImage = asset("105fd02fb9438d45136ea7222c6e810c77b3fe72", 1124);
export const bodyCareImage = asset("3e923f0f284952d223811a5789124b4230df206e", 2800);
