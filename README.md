# dsl – douglas & sons (pvt) ltd. website

A rebuild of the dsl corporate site (previously WordPress + Elementor) as a fast, fully static Next.js app. The design follows the original site, with its content cleaned up.

- **Next.js 16** (App Router, Cache Components) with **React 19** and **Tailwind CSS 4**
- Every page is prerendered at build time (133 routes), including 77 brand pages and 29 product-category pages
- All images are responsive **WebP**, generated from the originals by `scripts/optimize-images.mjs`
- No CMS or database: content lives in `src/data/`

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (standalone server in .next/standalone)
npm run lint
```

Node 20.9 or newer.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical links, the sitemap and structured data. Defaults to `https://douglasdsl.com`. |
| `ENQUIRY_WEBHOOK_URL` | Where the contact, dealer and dealership forms are sent: a JSON POST to Zapier, Make, n8n, a CRM or an email relay. Without it, the forms tell visitors to email or call instead, and nothing is lost silently. |
| `ENQUIRY_WEBHOOK_TOKEN` | Optional. Sent as `Authorization: Bearer …` to the webhook. |

Each submission sent to the webhook looks like this:

```json
{ "form": "dealer", "formTitle": "Find a dealer near you", "submittedAt": "2026-12-21T09:30:00.000Z", "page": "https://douglasdsl.com/local-partners/", "fields": { "firstName": "…" } }
```

Forms are validated on both client and server (`src/lib/forms.ts`), and a hidden honeypot field filters out simple bots.

## Deploy

**Docker** (any host, including Openship):

```bash
docker build -t dsl-web .
docker run -p 3000:3000 -e ENQUIRY_WEBHOOK_URL=https://… dsl-web
```

**Vercel** works with no extra settings.

Images under `/img/` are served with a one-year immutable cache. Pages are static HTML, so put a CDN in front for the best results.

## Content

| What | Where |
| --- | --- |
| Brands (77) | `src/data/brands.json` |
| Product categories | `src/data/categories.json` |
| Company details, navigation, footer | `src/data/site.ts` |
| Leadership, awards | `src/data/about.ts` |
| Timeline | `src/data/timeline.json` |
| News | `src/data/news.ts` |
| Privacy policy, terms | `src/data/privacy-policy.json`, `src/data/terms-conditions.json` |

Old WordPress URLs (`/blog/`, `/shop/`, `/product/<slug>/`, `/find-a-dealer/`, `/elementor-2065/`, demo pages) redirect permanently to their new homes. See `redirects()` in `next.config.ts`.

## Images

All images are WebP. Each one is stored at several widths (`public/img/<name>-<width>.webp`), and `src/lib/image-loader.ts` lets `next/image` choose the right file for the screen. There is no image server, so there is nothing to scale or cache at runtime.

To add or replace an image:

1. Add an entry to `scripts/image-sources.json`, e.g. `{ "name": "new-brand", "file": "New-Brand.png", "cap": 640 }`. `cap` is the largest width to generate. The script also accepts `crop`, `trim` and `quality`.
2. Run `SRC=/folder/with/originals node scripts/optimize-images.mjs new-brand`.
3. Use it in a page with `<Img name="new-brand" alt="…" />`.
4. Run `node scripts/prune-images.mjs --write` to delete images that are no longer used.

Encoding starts at q80 (q86 for images with transparency). The script compares the full-size result with the original using SSIM and raises quality until it scores at least 0.975, so photos stay visually identical to the original while flat graphics stay small. Across the original 314 images, the sources totalled 193 MB; the 270 images in use now take 30 MB, all sizes included. A visitor downloads only the one size they need.

`src/app/icon.png` and `apple-icon.png` are PNG because browsers and home-screen launchers require it. They come from `scripts/make-icons.mjs`.
