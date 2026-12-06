import { NextResponse } from "next/server";
import { shippingFor } from "@/lib/config";
import { createOrder, getProducts, wcConfigured } from "@/lib/woocommerce";

export const dynamic = "force-dynamic";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.");
  }

  // Spam trap: bots fill hidden fields. Pretend it worked.
  if (clean(body.website, 50)) {
    return NextResponse.json({ orderId: "0", total: 0 });
  }

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const email = clean(body.email, 100);
  const address = clean(body.address, 200);
  const city = clean(body.city, 80);
  const notes = clean(body.notes, 300);

  if (name.length < 2) return fail("Please enter your full name.");
  if (!/^\+?[\d\s-]{7,20}$/.test(phone)) return fail("Please enter a valid phone number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.");
  if (address.length < 5) return fail("Please enter your delivery address.");
  if (city.length < 2) return fail("Please enter your area or city.");

  const raw = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  const wanted = new Map<number, number>();
  for (const it of raw) {
    const id = Number((it as { id?: unknown })?.id);
    const qty = Number((it as { qty?: unknown })?.qty);
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return fail("Your cart has an invalid item. Please review it and try again.");
    }
    wanted.set(id, Math.min(99, (wanted.get(id) ?? 0) + qty));
  }
  if (wanted.size === 0) return fail("Your cart is empty.");

  // Prices always come from the shop catalogue, never from the browser.
  const catalogue = await getProducts();
  let subtotal = 0;
  const items: { id: number; qty: number }[] = [];
  for (const [id, qty] of wanted) {
    const product = catalogue.find((p) => p.id === id);
    if (!product) return fail("An item in your cart is no longer available. Please review your cart.");
    if (!product.inStock) return fail(`${product.name} is out of stock. Please remove it and try again.`);
    subtotal += product.price * qty;
    items.push({ id, qty });
  }
  const shipping = shippingFor(subtotal);
  const fallbackTotal = subtotal + shipping;

  if (!wcConfigured) {
    // Demo mode: nothing is saved anywhere.
    return NextResponse.json({ orderId: `DEMO-${Date.now().toString().slice(-6)}`, total: fallbackTotal, demo: true });
  }

  try {
    const order = await createOrder({ items, name, phone, email, address, city, notes, shipping });
    const total = Number(order.total);
    return NextResponse.json({ orderId: order.id, total: Number.isFinite(total) && total > 0 ? total : fallbackTotal });
  } catch (err) {
    console.error("[checkout] could not create WooCommerce order", err);
    return fail("We could not place your order right now. Please try again or message us.", 502);
  }
}
