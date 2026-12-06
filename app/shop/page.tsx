import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductCard";
import { getProducts } from "@/lib/woocommerce";

export const revalidate = 60;
export const metadata: Metadata = { title: "Shop eggs" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const all = await getProducts();

  const cats = new Map<string, string>();
  for (const p of all) for (const c of p.categories) cats.set(c.slug, c.name);

  const products = cat ? all.filter((p) => p.categories.some((c) => c.slug === cat)) : all;

  return (
    <>
      <div className="container page-head">
        <h1>Shop eggs</h1>
        <p>Fresh from the farm. Add to your cart and pay on delivery.</p>
      </div>
      <div className="page-content">
        <div className="container">
          {cats.size > 1 && (
            <nav className="chips" aria-label="Categories">
              <Link className="chip" href="/shop" aria-current={!cat ? "page" : undefined}>All</Link>
              {[...cats.entries()].map(([slug, name]) => (
                <Link
                  key={slug}
                  className="chip"
                  href={`/shop?cat=${encodeURIComponent(slug)}`}
                  aria-current={cat === slug ? "page" : undefined}
                >
                  {name}
                </Link>
              ))}
            </nav>
          )}
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="empty">
              <p>No products found here yet.</p>
              <Link className="btn btn--secondary" href="/shop">See all products</Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
