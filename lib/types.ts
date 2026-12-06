export type Category = { id: number; slug: string; name: string };

export type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  regularPrice: number;
  onSale: boolean;
  shortDescription: string;
  description: string;
  image: string | null;
  categories: Category[];
  inStock: boolean;
  featured: boolean;
};

export type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string | null;
  qty: number;
};
