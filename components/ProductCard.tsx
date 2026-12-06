import Link from "next/link";
import { formatPrice } from "@/lib/config";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCart";
import { EggPlaceholder } from "./Icon";

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="product-card">
      {product.onSale && <span className="badge">Sale</span>}
      <span className="thumb">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt="" loading="lazy" />
        ) : (
          <EggPlaceholder />
        )}
      </span>
      <h3>
        <Link href={`/product/${product.slug}`}>{product.name}</Link>
      </h3>
      <span className="price">
        {product.onSale && <del>{formatPrice(product.regularPrice)}</del>}
        {formatPrice(product.price)}
      </span>
      <AddToCartButton product={product} />
    </li>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="products">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </ul>
  );
}
