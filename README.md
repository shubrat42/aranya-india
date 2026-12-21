# Aranya — Furniture & Interiors

A premium Indian furniture and interior design website for **Aranya**, a Jaipur-born studio making hand-finished furniture since 2012.

Built with Vite, React, React Router and plain CSS. Fonts and images are stored locally, so the site has no runtime image or font dependencies.

## Pages

- `/` — Home: hero slider, collections, bestsellers, journal and process
- `/about` — Studio story, craft, values and team
- `/shop` — Full catalogue with category, collection, search, sort and filters
- `/shop/:slug` — Product details with options, dimensions, care, delivery and related pieces
- `/inspiration` — Room stories and lookbook
- `/contact` — Enquiries, studio visits, services and FAQs

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Demo behaviour

The bag is saved in `localStorage` under `aranya-bag-v1`, so it survives page reloads. Enquiries, newsletter signups and orders are saved locally in the browser only (`aranya-enquiries`, `aranya-newsletter`, `aranya-orders`).

Checkout, enquiry forms and newsletter signup are front-end demos. They do not charge money, send email or store data on a server. Connect a real payment and email provider before taking live orders.

## Deploy

The repo includes `vercel.json` with a single-page-app rewrite, so deep links such as `/shop/tara` work on refresh. Import the repo in Vercel, or run:

```bash
vercel --prod
```
