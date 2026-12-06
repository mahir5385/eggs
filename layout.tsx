import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/config";
import { wcConfigured } from "@/lib/woocommerce";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${site.name} | Fresh farm eggs delivered`, template: `%s | ${site.name}` },
  description: "Order fresh farm eggs online. Chicken, duck and quail eggs, trays and bulk packs, delivered to your door.",
};

export const viewport: Viewport = { themeColor: "#2F5D3A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap"
        />
      </head>
      <body>
        <CartProvider>
          <a className="sr-only skip-link" href="#main">
            Skip to content
          </a>
          {!wcConfigured && (
            <div className="demo-banner">
              Demo mode: these are sample products. Connect WooCommerce to show your real eggs (see README).
            </div>
          )}
          {site.topbar && <div className="topbar">{site.topbar}</div>}
          <Header name={site.name} />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
