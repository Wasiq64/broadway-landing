# Broadway Fine Jewelry — Landing Page

Static, dependency-free landing page recreated from the client reference image.
Open `index.html` through any web server (or drop the folder onto any static host).

```
broadway-landing/
├── index.html                  Page shell (semantic sections + mount points)
├── assets/css/broadway.css     All styles, scoped under .bfj (no global CSS changes)
├── assets/js/site-config.js    ← ALL content, links, products, socials (edit this)
├── assets/js/broadway.js       Renderer + one-time TikTok embed loader
└── assets/img/
    ├── broadway-logo.webp/.png Client logo, ring frame removed to match reference
    ├── broadway-logo-circle.png Client logo as supplied (used for og:image)
    └── products/                4 product photos (supplied by client)
```

## Project investigation result

No existing website codebase was provided. The only client assets were the
reference UI image, the logo, and the TikTok creator embed. The page is
therefore built as framework-agnostic HTML/CSS/vanilla JS so it can be
dropped into whatever stack the live site uses (see "Integrating" below).
**Branding:** the reference and logo both read *BROADWAY FINE JEWELRY*; that is
used throughout. "Chico Cash Broadway" (meeting name) does not appear in any
supplied asset and is not used.

## ⛔ Missing client information (to collect)

Nothing below was invented. Each item renders as a visible but non-clickable
"link coming soon" state until filled in `assets/js/site-config.js`.

| Item | Config key | Status |
|---|---|---|
| Etsy store URL | `links.etsyStore` | ✅ supplied (also used for "View more on Etsy" and as each product's fallback link) |
| Livestream shopping URL | `links.livestream` | ⛔ missing |
| 4 product photos | `products[i].image` | ✅ supplied — `assets/img/products/` |
| 4 Etsy listing URLs | `products[i].url` | ⛔ missing — falls back to the Etsy store link |
| Instagram URL | `social[0].url` | ⛔ missing |
| Facebook URL | `social[2].url` | ⛔ missing |
| Whatnot URL | `social[3].url` | ⛔ missing |
| Poshmark URL | `social[4].url` | ⛔ missing |
| 3 TikTok video URLs (optional) | `tiktok.videos` | not supplied — creator embed used instead |
| TikTok profile | `tiktok.profileUrl` | ✅ `https://www.tiktok.com/@broadwayfinejewelry` |
| Logo | `brand.logo` | ✅ supplied |

The product photos and TikTok thumbnails in the reference image are mock-ups
and were intentionally **not** used as product imagery.

Product images: 4:3, at least 800×600, WebP preferred, saved to e.g.
`assets/img/products/`. Only `https://` URLs are accepted as links.

## TikTok section

* Uses the client's creator embed with `cite`, `data-unique-id`,
  `data-embed-type="creator"` and sizing preserved.
* `embed.js` is injected **once**, only on this page, after the blockquote
  exists. If a `<script src="https://www.tiktok.com/embed.js">` is already on
  the page it is reused, not duplicated.
* If the script fails or no iframe appears within 12 s, a styled fallback with
  a "Watch on TikTok" link is shown. A `<noscript>` link covers no-JS visitors.
* Add up to three real video URLs to `tiktok.videos` to switch to individual
  video embeds (3-up grid on desktop, stacked on mobile) — no code changes.
* The "Follow @broadwayfinejewelry" button is always shown.

## Responsive behaviour

| Width | CTAs | Products | Social |
|---|---|---|---|
| > 860px | 2 in a row | 4 in a row | 5 in a row |
| 641–860px | 2 in a row | 2 × 2 | 5 in a row |
| 360–640px | stacked | 2 × 2 | 3 + 2 centred |
| < 360px | stacked | 1 column | 3 + 2 centred |

Verified at 1280, 820, 390 and 320px: no horizontal overflow, equal card
heights per row, equal CTA heights, touch targets ≥ 44px for main buttons.

## Integrating into an existing site

* **Static / custom HTML:** copy the folder; link to `index.html`.
* **WordPress (classic or Elementor):** upload `assets/` to the theme or media,
  paste the `<main class="bfj">…</main>` markup into a Custom HTML block /
  Elementor HTML widget, and enqueue `broadway.css`, `site-config.js`,
  `broadway.js` **on this page only** (e.g. `is_page('broadway')` in
  `wp_enqueue_scripts`). The loader skips TikTok's script if it's already present.
* **React / Next.js:** each renderer function maps 1:1 to a component
  (`BrandLogo`, `MainCTAButtons`, `LatestProducts`/`ProductCard`,
  `TikTokSection`/`TikTokEmbed`, `SocialMediaSection`/`SocialMediaIcon`).
  Import `site-config.js` as data, keep `broadway.css` as a module or global
  scoped under `.bfj`, and load `embed.js` from a client component with
  `next/script` (`strategy="lazyOnload"`) or a `useEffect` guarded by a
  module-level flag so re-renders don't re-inject it.

## Notes

* Fonts: Cinzel (headings/labels) and Cormorant Garamond (body) from Google
  Fonts, with serif fallbacks. Self-host if the site avoids third-party fonts.
* Etsy, Instagram, TikTok and Facebook icons use their official glyph paths
  (Simple Icons). Whatnot and Poshmark are simplified line glyphs; swap in
  official brand marks if the client has them.
* All external links open in a new tab with `rel="noopener noreferrer"`.
