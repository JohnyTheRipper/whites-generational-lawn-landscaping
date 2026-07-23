# White's Generational Lawn & Landscaping Website

Mobile-first Next.js static website for White's Generational Lawn & Landscaping, Inc. in Jacksonville, North Carolina. This project was copied from an existing example site and then reworked in this separate directory so the original websites remain untouched.

The site focuses on free on-site estimate requests, verified services, supplied lawn and landscaping photos, Jacksonville and Piney Green service-area content, and straightforward local lawn-care messaging.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide icons
- Static export for GitHub Pages or static hosting
- Client-side estimate form with call/text/email fallbacks

## Local Setup

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000` by default.

## Development Commands

```bash
npm run lint
npm run typecheck
npm run build
npm run check:export
npm run smoke:browser
```

`npm run build` uses `output: "export"` in `next.config.mjs` and writes the static site to `out/`.

## Edit Business Information

Edit `src/data/business.ts` for business name, service area, phone, email, services, FAQs, gallery items, SEO fields, and form settings.

The current phone number, email address, Jacksonville NC location, Piney Green NC service area, free on-site estimate language, verified service list, and no-pricing approach match the supplied brief.

## Visual Assets

Supplied public images used by the site:

- `public/images/flat_lawn_1.jpg`
- `public/images/Bushes_1.jpg`
- `public/images/banner.jpg`
- `public/images/Icon+Logo.jpg`

`reference/ads/AD_1.jpg` and `reference/ads/AD_2.jpg` were used only as color/style references for the black, green, white, and red visual direction. Ad images are not embedded in the website or deployed from `public/`. Add more owner-approved project photos when available.

## Connect a Real Form Backend

The estimate form validates fields client-side. When `NEXT_PUBLIC_ESTIMATE_FORM_ENDPOINT` is configured, the form posts to that endpoint so a static form provider can email the business. When the endpoint is not configured, the form prepares a text/email request and clearly tells the visitor the website form did not send.

Recommended static-form options:

- Formspree
- Web3Forms
- FormSubmit

Do not commit SMTP credentials or private API keys. Add only public static-form endpoints or public access keys that the chosen provider says are safe for browser use.

## Routes

- `/`
- `/about`
- `/services`
- `/lawn-maintenance`
- `/landscaping`
- `/seasonal-cleanup`
- `/gallery`
- `/service-area`
- `/faq`
- `/contact`
- `/areas/jacksonville`
- `/areas/piney-green`
- `/privacy`
- `/accessibility`

## Accuracy Notes

Do not add owner names, founder names, team members, street addresses, hours, years in business, ratings, review counts, insurance status, licensing status, certifications, guarantees, awards, exact turnaround times, recurring schedules, prices, discounts, commercial contracts, financing, emergency services, tree-removal capabilities, irrigation services, hardscaping services, pest-control services, fertilization services, or chemical-treatment capabilities without owner verification.
