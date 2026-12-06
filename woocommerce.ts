import "server-only";
import type { Product } from "./types";
import { sampleProducts } from "./sample-products";

const base = (process.env.WC_URL || "").replace(/\/+$/, "");
const key = process.env.WC_CONSUMER_KEY || "";
const secret = process.env.WC_CONSUMER_SECRET || "";

export const wcConfigured = Boolean(base && key && secret);

function authHeader() {
  return "Basic " + Buffer.from(`${key}:${secret}`).toString("base64");
}

export async function wcFetch<T>(
  path: string,
  init: RequestInit & { next?: { revalidate?: number } } = {}
): Promise<T> {
  const res = await fetch(`${base}/wp-json/wc/v3${path}`, {
    ...init,
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`WooCommerce ${res.status} ${path}: ${text.slice(0, 200)}`);
  }
  return (await res.json()) as T;
}

function stripHtml(html: string): string {
  return (html || "")
    .replace(/<\s*br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

type WcProduct = {
  id: number;
  slug: string;
  name: string;
  price: string;
  regular_price: string;
  on_sale: boolean;
  short_description: string;
  description: string;
  images: { src: string }[];
  categories: { id: number; slug: string; name: string }[];
  stock_status: string;
  featured: boolean;
  type: string;
  purchasable: boolean;
};

function mapProduct(p: WcProduct): Product {
  const price = parseFloat(p.price) || 0;
  return {
    id: p.id,
    slug: p.slug,
    name: stripHtml(p.name),
    price,
    regularPrice: parseFloat(p.regular_price) || price,
    onSale: p.on_sale,
    shortDescription: stripHtml(p.short_description),
    description: stripHtml(p.description),
    image: p.images?.[0]?.src ?? null,
    categories: (p.categories || []).map((c) => ({ id: c.id, slug: c.slug, name: stripHtml(c.name) })),
    inStock: p.stock_status !== "outofstock" && p.purchasable !== false,
    featured: p.featured,
  };
}

/** All published, simple products (cached for 60 seconds). Falls back to sample data when WooCommerce is not configured. */
export async function getProducts(): Promise<Product[]> {
  if (!wcConfigured) return sampleProducts;
  try {
    const data = await wcFetch<WcProduct[]>("/products?per_page=100&status=publish", {
      next: { revalidate: 60 },
    });
    // Variable products need a variation picker, which this starter does not include; show simple products only.
    return data.filter((p) => p.type === "simple").map(mapProduct);
  } catch (err) {
    console.error("[woocommerce] could not load products", err);
    return [];
  }
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug);
}

export type OrderInput = {
  items: { id: number; qty: number }[];
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  notes: string;
  shipping: number;
};

export async function createOrder(input: OrderInput): Promise<{ id: number | string; total: string }> {
  const [first, ...rest] = input.name.trim().split(/\s+/);
  const person = {
    first_name: first,
    last_name: rest.join(" "),
    address_1: input.address,
    city: input.city,
    country: "",
  };
  const order = await wcFetch<{ id: number; total: string }>("/orders", {
    method: "POST",
    cache: "no-store",
    body: JSON.stringify({
      status: "processing",
      payment_method: "cod",
      payment_method_title: "Cash on delivery",
      set_paid: false,
      customer_note: input.notes,
      billing: { ...person, phone: input.phone, email: input.email },
      shipping: person,
      line_items: input.items.map((i) => ({ product_id: i.id, quantity: i.qty })),
      shipping_lines:
        input.shipping > 0
          ? [{ method_id: "flat_rate", method_title: "Delivery", total: input.shipping.toFixed(2) }]
          : [],
    }),
  });
  return { id: order.id, total: order.total };
}
