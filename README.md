# Bade Clothing

Website for **Bade Clothing**, a Lagos menswear label making bespoke and ready-to-wear kaftans, two-piece sets and shirts.

Built with Next.js 16 (App Router), React 19 and TypeScript. Layout inspired by a minimal fashion-store structure (framed hero, product rows, collections, statement band, order CTA, dark footer), dressed in the Bade gold-on-cream identity.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

Everything lives in `src/content/site.ts`:

- **Contact**: phone, WhatsApp, Instagram, address
- **Products**: name, collection, summary, details, images and optional video
- **Collections**, **size guide**, **order steps**, **custom order info** and **policies**

There is no cart or checkout. Every "Order" button opens WhatsApp with a pre-filled message (product, size, colour, quantity), matching how Bade takes orders today.

## Media

- `public/images/products/*.webp`: product photos (1200×1600)
- `public/videos/*.mp4`: reels (540p, H.264). `hero-*.mp4` are silent, caption-free loops cut for the homepage hero.
- `public/images/posters/*.webp`: video poster frames
- `public/images/logo.png` / `logo-light.png`: logo cut from the brand card (transparent)

To add a product, drop a 3:4 photo into `public/images/products/` and add an entry to `products` in `site.ts`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero reels, new arrivals, pillars, collections, statement, "In Motion" reels, two-piece sets, order CTA |
| `/shop` | All products with search and collection filters |
| `/shop/collections/[slug]` | Kaftans, Two-Piece Sets, Shirts |
| `/shop/[slug]` | Product page: gallery + reel, size/quantity picker, WhatsApp order, details/size guide/policies |
| `/about` | Brand story |
| `/how-to-order` | Steps, custom orders & production, delivery, policies, size guide, contact |
