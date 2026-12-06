import type { Product } from "./types";

// Shown only until WooCommerce is connected (see README). Not real products or prices.
const chicken = { id: 1, slug: "chicken-eggs", name: "Chicken eggs" };
const duck = { id: 2, slug: "duck-eggs", name: "Duck eggs" };
const quail = { id: 3, slug: "quail-eggs", name: "Quail eggs" };
const bulk = { id: 4, slug: "trays-and-bulk", name: "Trays and bulk" };

const p = (
  id: number,
  slug: string,
  name: string,
  price: number,
  shortDescription: string,
  categories: Product["categories"],
  extra: Partial<Product> = {}
): Product => ({
  id,
  slug,
  name,
  price,
  regularPrice: price,
  onSale: false,
  shortDescription,
  description: shortDescription,
  image: null,
  categories,
  inStock: true,
  featured: false,
  ...extra,
});

export const sampleProducts: Product[] = [
  p(101, "farm-eggs-dozen", "Farm eggs, dozen", 180, "Twelve fresh brown eggs, packed in a protective carton.", [chicken], { featured: true }),
  p(102, "farm-eggs-half-dozen", "Farm eggs, half dozen", 95, "Six fresh brown eggs. A good size to start with.", [chicken], { featured: true }),
  p(103, "tray-of-30", "Tray of 30 eggs", 420, "A full tray for families and small kitchens.", [bulk, chicken], { featured: true, regularPrice: 450, onSale: true }),
  p(104, "family-pack-60", "Family pack, 60 eggs", 820, "Two trays packed together for the best price per egg.", [bulk], { featured: true }),
  p(105, "duck-eggs-6", "Duck eggs, six", 270, "Rich, large duck eggs. Great for baking.", [duck]),
  p(106, "quail-eggs-24", "Quail eggs, 24", 240, "Small speckled quail eggs, packed in a safe tray.", [quail]),
];
