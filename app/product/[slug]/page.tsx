import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartWithQty } from "@/components/AddToCart";
import { EggPlaceholder } from "@/components/Icon";
import { ProductGrid } from "@/components/ProductCard";
import { formatPrice } from "@/lib/config";
import { getProduct, getProducts } from "@/lib/woocommerce";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.shortDescription.slice(0, 160) || undefined };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const all = await getProducts();
  const catSlugs = new Set(product.categories.map((c) => c.slug));
  const related = all
    .filter((p) => p.id !== product.id && p.categories.some((c) => catSlugs.has(c.slug)))
    .slice(0, 4);

  const longText = product.description && product.description !== product.shortDescription ? product.description : "";

  return (
    <div className="container">
      <p className="breadcrumb">
        <Link href="/shop">Shop</Link> / {product.name}
      </p>

      <div className="product-page">
        <div className="product-photo">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.name} fetchPriority="high" />
          ) : (
            <EggPlaceholder />
          )}
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <span className="price">
            {product.onSale && <del>{formatPrice(product.regularPrice)}</del>}
            {formatPrice(product.price)}
          </span>
          {product.shortDescription && <p className="short">{product.shortDescription}</p>}
          <AddToCartWithQty product={product} />
          {longText && <div className="long-desc">{longText}</div>}
        </div>
      </div>

      {related.length > 0 && (
        <section style={{ paddingBottom: 80 }}>
          <h2>You might also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
