"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { Icon } from "@/components/Icon";
import { formatPrice, shippingFor } from "@/lib/config";

export default function CheckoutPage() {
  const { items, ready, subtotal, clear } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, qty: i.qty })),
          name: f.get("name"),
          phone: f.get("phone"),
          email: f.get("email"),
          address: f.get("address"),
          city: f.get("city"),
          notes: f.get("notes"),
          website: f.get("website"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }
      clear();
      const q = new URLSearchParams({ order: String(data.orderId), total: String(data.total) });
      router.push(`/order-confirmed?${q.toString()}`);
    } catch {
      setError("We could not reach the shop. Check your connection and try again.");
      setBusy(false);
    }
  }

  if (!ready) {
    return <div className="container page-head"><p aria-live="polite">Loading…</p></div>;
  }

  if (items.length === 0) {
    return (
      <div className="container page-head" style={{ paddingBottom: 96 }}>
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link className="btn" href="/shop">Shop eggs</Link>
      </div>
    );
  }

  return (
    <>
      <div className="container page-head">
        <h1>Checkout</h1>
      </div>
      <div className="page-content">
        <div className="container cart-layout">
          <form className="form-grid" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" type="text" autoComplete="name" required maxLength={80} />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone number</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={20} inputMode="tel" />
            </div>
            <div className="field">
              <label htmlFor="email">Email <span className="opt">(optional)</span></label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={100} />
            </div>
            <div className="field">
              <label htmlFor="address">Delivery address</label>
              <input id="address" name="address" type="text" autoComplete="street-address" required maxLength={200} />
            </div>
            <div className="field">
              <label htmlFor="city">Area or city</label>
              <input id="city" name="city" type="text" autoComplete="address-level2" required maxLength={80} />
            </div>
            <div className="field">
              <label htmlFor="notes">Delivery notes <span className="opt">(optional)</span></label>
              <textarea id="notes" name="notes" maxLength={300} />
            </div>

            <div className="pay-option">
              <Icon name="cash" />
              <div>
                <strong>Cash on delivery</strong>
                <span>Pay in cash when your eggs arrive.</span>
              </div>
            </div>

            {/* Spam trap: real visitors never see or fill this field. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {error && <p className="error-msg" role="alert">{error}</p>}

            <button className="btn btn--full" type="submit" disabled={busy}>
              {busy ? "Placing order…" : `Place order · ${formatPrice(total)}`}
            </button>
          </form>

          <aside className="summary" aria-label="Order summary">
            <h2>Your order</h2>
            <dl>
              {items.map((i) => (
                <div className="row" key={i.id}>
                  <dt>{i.name} × {i.qty}</dt>
                  <dd style={{ margin: 0 }}>{formatPrice(i.price * i.qty)}</dd>
                </div>
              ))}
              <div className="row"><dt>Delivery</dt><dd style={{ margin: 0 }}>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
              <div className="row row--total"><dt>Total</dt><dd style={{ margin: 0 }}>{formatPrice(total)}</dd></div>
            </dl>
            <Link href="/cart">Edit cart</Link>
          </aside>
        </div>
      </div>
    </>
  );
}
