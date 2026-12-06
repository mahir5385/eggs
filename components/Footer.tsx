import Link from "next/link";
import { digits, site } from "@/lib/config";
import { Icon } from "./Icon";

export function Footer() {
  const hasContact = site.phone || site.whatsapp || site.email || site.address;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <Icon name="egg" />
              <span>{site.name}</span>
            </Link>
            <p>Fresh eggs from our farm to your kitchen.</p>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link href="/shop">All eggs</Link></li>
              <li><Link href="/cart">Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4>Help</h4>
            <ul>
              <li><Link href="/#how-it-works">How it works</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              {site.phone && <li><a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}>{site.phone}</a></li>}
              {site.whatsapp && (
                <li>
                  <a href={`https://wa.me/${digits(site.whatsapp)}`} rel="noopener noreferrer">Order on WhatsApp</a>
                </li>
              )}
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.address && <li>{site.address}</li>}
              {!hasContact && <li>Add your contact details in the environment variables (see README).</li>}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
