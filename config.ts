// Shop details. NEXT_PUBLIC_* values are read at build time; set them in Vercel > Settings > Environment Variables.
const num = (v: string | undefined, fallback: number) => {
  const n = Number(v);
  return v !== undefined && v !== "" && Number.isFinite(n) ? n : fallback;
};

const symbol = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "৳";

export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Egg Shop",
  currency: symbol,
  topbar:
    process.env.NEXT_PUBLIC_TOPBAR ??
    `Free delivery on orders over ${symbol}500. Fresh eggs packed every morning.`,
  phone: process.env.NEXT_PUBLIC_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  address: process.env.NEXT_PUBLIC_ADDRESS || "",
  heroImage: process.env.NEXT_PUBLIC_HERO_IMAGE || ""/hero.jpg",
  storyImage: process.env.NEXT_PUBLIC_STORY_IMAGE || "",
  shippingFlat: num(process.env.NEXT_PUBLIC_SHIPPING_FLAT, 60),
  freeShippingOver: num(process.env.NEXT_PUBLIC_FREE_SHIPPING_OVER, 500),
};

export function formatPrice(n: number): string {
  const rounded = Math.round(n * 100) / 100;
  return `${site.currency}${rounded.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

export function shippingFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= site.freeShippingOver ? 0 : site.shippingFlat;
}

export function digits(v: string): string {
  return v.replace(/\D/g, "");
}
