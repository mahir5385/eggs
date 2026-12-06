"use client";

import Link from "next/link";
import { Stepper } from "@/components/AddToCart";
import { useCart } from "@/components/CartProvider";
import { EggPlaceholder } from "@/components/Icon";
import { formatPrice, shippingFor, site } from "@/lib/config";

export default function CartPage() {
  const { items, ready, subtotal, setQty, remove } = useCart();
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  return (
    <>
      <div className="container page-head">
        <h1>Your cart</h1>
      </div>
      <div className="page-content">
        <div className="container">
          {!ready ? (
            <p aria-live="polite">Loading your cart…</p>
          ) : items.length === 0 ? (
            <div className="empty">
              <p>Your cart is empty.</p>
              <Link className="btn" href="/shop">Shop eggs</Link>
            </div>
          ) : (
            <div className="cart-layout">
              <ul className="cart-list">
                {items.map((i) => (
                  <li className="cart-row" key={i.id}>
                    <span className="thumb">
                      {i.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={i.image} alt="" />
                      ) : (
                        <EggPlaceholder />
                      )}
                    </span>
                    <div>
                      <h3><Link href={`/product/${i.slug}`}>{i.name}</Link></h3>
                      <span className="price" style={{ marginBottom: 0 }}>{formatPrice(i.price)}</span>
                    </div>
                    <div className="controls">
                      <Stepper value={i.qty} onChange={(n) => setQty(i.id, n)} label={`Quantity for ${i.name}`} />
                      <strong>{formatPrice(i.price * i.qty)}</strong>
                      <button className="link-btn" type="button" onClick={() => remove(i.id)} aria-label={`Remove ${i.name}`}>
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="summary" aria-label="Order summary">
                <h2>Summary</h2>
                <dl>
                  <div className="row"><dt>Subtotal</dt><dd style={{ margin: 0 }}>{formatPrice(subtotal)}</dd></div>
                  <div className="row"><dt>Delivery</dt><dd style={{ margin: 0 }}>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
                  <div className="row row--total"><dt>Total</dt><dd style={{ margin: 0 }}>{formatPrice(total)}</dd></div>
                </dl>
                {shipping > 0 && (
                  <p className="hint">Add {formatPrice(site.freeShippingOver - subtotal)} more for free delivery.</p>
                )}
                <Link className="btn btn--full" href="/checkout">Checkout</Link>
              </aside>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
