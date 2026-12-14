# Sandeep Sharma's portfolio

A single-page React portfolio built with Vite. Its opening project spotlight pairs original, photo-free travel artwork with product screenshots. The visitor can browse the builds and open the live projects; the showcase never auto-advances.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

## Build and deploy

`npm run lint` checks the source. `npm run build` creates the static site in `dist`. Run `npm run preview` to check that build locally. For hosting, select **Vite** as the framework, `npm run build` as the build command, and `dist` as the publish directory. No Next.js server is needed.

For link previews when sharing with clients, build with the site's actual public base URL (including its subdirectory, if any): `npm run build -- --base=https://your-domain.example/`. This gives crawlers an absolute URL for the branded [share image](./public/share-card.png).

## Update content

Edit [the portfolio data](./src/portfolio.js) for project entries, profile links, and freelance services. The opening spotlight uses the first three linked projects and optionally displays `spotlightArt` instead of a screenshot. The work index features the first two projects; its archive shows the full list. Keep project artwork and screenshots in [the image directory](./public/static/img).

For an unreleased project, omit `url`, set the visible label to `Not live yet`, and use `cover: true` for its illustration. The card stays in the archive without a link. Screenshot-based projects without a URL still open their snapshot.

The [product lab](./src/components/ProductDemos.jsx) is separate from delivered work. Its original, browser-only demos illustrate [stock replenishment](https://www.odoo.com/documentation/16.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment.html) and [per-seat subscription pricing](https://docs.stripe.com/billing/subscriptions/quantities) using sample data. They do not place orders or process payments.

The [contact form](./src/components/Contact.jsx) uses EmailJS's browser SDK with the existing public service configuration. Its template expects `name`, `email`, `subject`, and `message`. Spotlight, service, and demo links prefill the editable subject; if the visitor omits it, the email uses “Freelance project enquiry”. When moving to a new domain, check the origin restrictions in the EmailJS account.
