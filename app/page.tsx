import Link from "next/link";
import { EggPlaceholder, Icon } from "@/components/Icon";
import { ProductGrid } from "@/components/ProductCard";
import { digits, site } from "@/lib/config";
import { getProducts } from "@/lib/woocommerce";

export const revalidate = 60;

export default async function Home() {
  const products = await getProducts();

  const featured = products.filter((p) => p.featured);
  const popular = (featured.length > 0 ? featured : products).slice(0, 8);

  // Top three categories by number of products.
  const counts = new Map<string, { slug: string; name: string; count: number }>();
  for (const p of products) {
    for (const c of p.categories) {
      const cur = counts.get(c.slug) ?? { slug: c.slug, name: c.name, count: 0 };
      cur.count += 1;
      counts.set(c.slug, cur);
    }
  }
  const cats = [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Farm fresh eggs</span>
            <h1>Fresh eggs, delivered to your door.</h1>
            <p className="lead">
              Collected daily from our hens, packed with care and brought to your kitchen while they are still fresh.
            </p>
            <div className="hero-cta">
              <Link className="btn" href="/shop">Shop eggs</Link>
              <Link className="btn btn--secondary" href="/#how-it-works">How it works</Link>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" />Order online in minutes</li>
              <li><Icon name="check" />Packed to arrive unbroken</li>
            </ul>
          </div>

          <div className="hero-art">
            {site.heroImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.heroImage} alt="Fresh eggs" fetchPriority="high" />
            ) : (
              <EggPlaceholder />
            )}
            <div className="hero-badge">
              Packed fresh<span>every order</span>
            </div>
          </div>
        </div>
      </section>

      <div className="trust">
        <div className="container">
          <ul className="trust-list">
            <li><Icon name="leaf" />Farm fresh</li>
            <li><Icon name="shield" />Safe packaging</li>
            <li><Icon name="truck" />Home delivery</li>
            <li><Icon name="clock" />Easy reordering</li>
          </ul>
        </div>
      </div>

      {cats.length > 1 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Browse</span>
              <h2>Pick your eggs</h2>
            </div>
            <div className="cat-grid">
              {cats.map((c, i) => (
                <Link
                  key={c.slug}
                  className={`cat-card${i === 0 ? " cat-card--feature" : ""}`}
                  href={`/shop?cat=${encodeURIComponent(c.slug)}`}
                >
                  <h3>{c.name}</h3>
                  <span className="count">{c.count} {c.count === 1 ? "product" : "products"}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--shell">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Popular</span>
            <h2>Fresh this week</h2>
          </div>
          {popular.length > 0 ? (
            <ProductGrid products={popular} />
          ) : (
            <p className="empty">Products are on their way. Please check back soon.</p>
          )}
          <p style={{ textAlign: "center", marginTop: 40 }}>
            <Link className="btn btn--secondary" href="/shop">See all products</Link>
          </p>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Simple ordering</span>
            <h2>From our farm to your table</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Choose your eggs</h3>
              <p>Pick a pack size or tray that suits your family or business.</p>
            </li>
            <li>
              <h3>Place your order</h3>
              <p>Enter your delivery details. Pay when your eggs arrive.</p>
            </li>
            <li>
              <h3>We deliver</h3>
              <p>Your eggs are packed carefully and brought to your door.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--shell" id="our-story">
        <div className="container split">
          <div className="split-art">
            {site.storyImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.storyImage} alt="Our farm" loading="lazy" />
            ) : (
              <Icon name="leaf" />
            )}
          </div>
          <div>
            <span className="eyebrow">Our farm</span>
            <h2>Eggs you can trust</h2>
            <p>
              Tell customers your story here: where your hens live, how you care for them and why you started. Edit
              this text in app/page.tsx.
            </p>
            <ul className="checks">
              <li><Icon name="check" /><span>Collected and packed by our own team</span></li>
              <li><Icon name="check" /><span>Clear sizes and honest prices</span></li>
              <li><Icon name="check" /><span>Questions? Message us any time</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Good to know</span>
            <h2>Questions, answered</h2>
          </div>
          <div className="faq">
            <details>
              <summary>Where do you deliver?</summary>
              <p>Replace this with your delivery areas and delivery days.</p>
            </details>
            <details>
              <summary>How do I pay?</summary>
              <p>You pay in cash when your eggs arrive. Replace this if you add other payment options.</p>
            </details>
            <details>
              <summary>What if an egg arrives broken?</summary>
              <p>Replace this with your breakage and refund policy.</p>
            </details>
            <details>
              <summary>Can I order in bulk?</summary>
              <p>Replace this with your bulk order details and how to contact you.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <h2>Ready for fresh eggs?</h2>
            <p>Place your first order today.</p>
            <div className="actions">
              <Link className="btn btn--yolk" href="/shop">Start shopping</Link>
              {site.whatsapp && (
                <a className="btn btn--cream" href={`https://wa.me/${digits(site.whatsapp)}`} rel="noopener noreferrer">
                  Ask on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
