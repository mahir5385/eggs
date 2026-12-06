# Egg Shop: Next.js storefront for Vercel + WooCommerce

A fast, mobile-friendly egg shop. The website runs on Vercel. Your products and orders live in WooCommerce on a WordPress host. Until you connect WooCommerce, the site runs in **demo mode** with sample products.

```
Customer's phone  -->  Vercel (this site)  -->  WooCommerce (WordPress host)
                         shows products          stores products and orders
                         takes orders            you manage everything here
```

## How it works
- Products, prices, photos and stock are read from WooCommerce (refreshed about every 60 seconds).
- The cart lives in the customer's browser. At checkout, the site creates a real order in WooCommerce. Prices are always taken from WooCommerce, never from the browser.
- Payment is **cash on delivery**. Online card payments are not included (see "Adding online payment" below).
- Only **simple** WooCommerce products are shown. Create sizes (half dozen, dozen, tray) as separate simple products.

## Step 1: Set up WooCommerce (once)
Vercel cannot run WordPress, so you need a small WordPress site somewhere (any WordPress host, for example at `shop.yourdomain.com`).
1. Install WordPress, then the free **WooCommerce** plugin, and finish its setup wizard (set your currency).
2. Add product categories and products (name, price, square photo, short description). Star ("feature") the ones you want on the homepage.
3. Make sure the site uses **HTTPS** and Settings > Permalinks is set to anything except "Plain".
4. Create API keys: WooCommerce > Settings > Advanced > REST API > Add key. Description "Vercel", permissions **Read/Write**. Copy the Consumer key (`ck_...`) and Consumer secret (`cs_...`). You only see the secret once.
5. In WooCommerce > Settings > Payments, enable **Cash on delivery** (orders from the site are recorded with this method).
6. Optional: WooCommerce > Settings > Emails, so you get a "New order" email for every order.

## Step 2: Put the code on GitHub
```bash
cd egg-shop-next
git init && git add . && git commit -m "Egg shop"
# create an empty repo on github.com, then:
git remote add origin https://github.com/YOU/egg-shop.git
git push -u origin main
```

## Step 3: Deploy on Vercel
1. Go to vercel.com > Add New > Project and import the GitHub repo. Vercel detects Next.js automatically.
2. Before clicking Deploy, open **Environment Variables** and add the values from `.env.example`:
   - `WC_URL`, `WC_CONSUMER_KEY`, `WC_CONSUMER_SECRET` (required to leave demo mode)
   - `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_CURRENCY_SYMBOL`, `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_ADDRESS`
   - `NEXT_PUBLIC_SHIPPING_FLAT`, `NEXT_PUBLIC_FREE_SHIPPING_OVER`, `NEXT_PUBLIC_TOPBAR`
3. Click Deploy. When it finishes, add your own domain under Project > Settings > Domains.
4. If you change an environment variable later, go to Deployments and Redeploy so it takes effect.

Keep the API keys only in Vercel's environment variables. Never commit a `.env` file.

## Step 4: Test before you announce
- The yellow "Demo mode" strip must be gone. If it is still there, the three `WC_*` variables are missing or wrong.
- Place a test order on your phone. It should appear in WooCommerce > Orders as "Processing" with Cash on delivery. Then cancel or delete it.
- Confirm the delivery fee matches your settings.

## Change things
| What | Where |
|---|---|
| Colors, fonts, spacing | `app/globals.css` (tokens at the top) and `DESIGN.md` |
| Farm story, FAQ, how-it-works text | `app/page.tsx` |
| Hero and story photos | `NEXT_PUBLIC_HERO_IMAGE`, `NEXT_PUBLIC_STORY_IMAGE` (a full URL, or put a file in `public/` and use `/hero.jpg`) |
| Delivery fee and free-delivery limit | `NEXT_PUBLIC_SHIPPING_FLAT`, `NEXT_PUBLIC_FREE_SHIPPING_OVER` |

Run locally: `npm install`, copy `.env.example` to `.env.local`, then `npm run dev`.

## Known limits
- **Delivery fee** is a single flat fee with a free-delivery threshold, set here and not read from WooCommerce shipping zones.
- **Stock** is checked when the order is placed. WooCommerce reduces stock for you when it processes the order.
- **Spam**: the checkout has a hidden trap field, but no rate limiting. If you get fake orders, add Vercel's Firewall rate limiting or a CAPTCHA.
- **Variable products and subscriptions** are not supported yet.

## Adding online payment later
Cash on delivery works with no extra setup. For card or mobile-wallet payments, the usual route is to send the customer to WooCommerce's own checkout (so the payment plugin handles the money) or to add a payment provider's API to `app/api/checkout/route.ts`. Ask for this as a next step and pick the provider available in your country.
