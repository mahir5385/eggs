import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { digits, formatPrice, site } from "@/lib/config";

export const metadata: Metadata = { title: "Order received", robots: { index: false } };

export default async function OrderConfirmed({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; total?: string }>;
}) {
  const { order, total } = await searchParams;
  const orderId = (order || "").replace(/[^A-Za-z0-9-]/g, "").slice(0, 24);
  const amount = Number(total);

  return (
    <div className="container">
      <div className="confirm">
        <div className="tick"><Icon name="check" /></div>
        <h1>Thank you!</h1>
        <p>
          We received your order{orderId ? <> <strong>#{orderId}</strong></> : null}.
          {Number.isFinite(amount) && amount > 0 ? <> Please have {formatPrice(amount)} ready in cash on delivery.</> : null}
        </p>
        <p>We will contact you shortly to confirm your delivery time.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link className="btn" href="/shop">Keep shopping</Link>
          {site.whatsapp && (
            <a className="btn btn--secondary" href={`https://wa.me/${digits(site.whatsapp)}`} rel="noopener noreferrer">
              Message us on WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
