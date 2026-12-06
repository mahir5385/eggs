"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";

export function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}

/** Add button for product cards. */
export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  if (!product.inStock) {
    return (
      <button className="btn btn--small btn--full add" disabled>
        Out of stock
      </button>
    );
  }
  return (
    <button
      className="btn btn--small btn--full add"
      type="button"
      onClick={() => {
        add(product, 1);
        setAdded(true);
      }}
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}

/** Quantity picker plus add button for the product page. */
export function AddToCartWithQty({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(t);
  }, [added]);

  if (!product.inStock) {
    return <p className="stock-note">Currently out of stock.</p>;
  }
  return (
    <div className="buy-row">
      <Stepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label="Quantity" />
      <button
        className="btn"
        type="button"
        onClick={() => {
          add(product, qty);
          setAdded(true);
        }}
      >
        {added ? "Added to cart" : "Add to cart"}
      </button>
    </div>
  );
}
