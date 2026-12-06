# Café Nogal (concept website)

A **concept website** for an imaginary neighborhood café, designed and built by
[LOGICYN Digital Solutions](https://logicyn-website.vercel.app) to show what a small
café or restaurant site can look like. **Café Nogal is not a real business**: the
address, phone number (a reserved 555-01xx number) and prices are examples, and the site
asks search engines not to list it.

## What it shows

- A one-page site made for phones: hero photo, menu with prices, gallery, hours and location.
- One tap to call and order for pickup.
- English and Spanish (`/es`), with a language switch.
- Its own warm look (Fraunces and Figtree, cream, espresso and terracotta), to show a design made for the business's brand.
- Accessible (WCAG 2.2 AA checks in the tests), fast and static.

## Built with

Next.js 16, TypeScript, Tailwind CSS 4, Lucide icons. Tested with Playwright (desktop and
phone, including axe accessibility checks) on GitHub Actions. Hosted on Vercel.

Photos: [Unsplash](https://unsplash.com) (free to use under the Unsplash License).

## Run it locally

```bash
npm install
npm run dev                       # http://localhost:3000
npm run build && npm run test:e2e # browser tests
```

All text and menu items are in `src/content/cafe.ts`; photos are listed in `src/content/photos.ts`.
