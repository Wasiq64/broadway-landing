# Broadway Fine Jewelry — WordPress Section Snippets

Five self-contained HTML files, one per page section. Each file includes its
**own HTML and its own `<style>` block** (and the TikTok one includes its own
small `<script>`) — no shared stylesheet, no shared JS, no dependency on the
other files. Drop any single file into a **Custom HTML** block (block editor)
or an **Elementor "HTML" widget**, in the order below, and it renders on its
own.

| File | Section |
|---|---|
| `01-logo.html` | Brand logo |
| `02-ctas.html` | "Shop Our Etsy" / "Shop Our Livestreams" buttons |
| `03-shop-latest.html` | Shop Our Latest (4 product cards) |
| `04-tiktok.html` | Latest from TikTok (official embed) |
| `05-follow-us.html` | Follow Us (social icons) |

## Images → Base64

The only raster image on the page is the brand logo. It's embedded directly
as a `data:` URI in `01-logo.html` (WebP + PNG fallback via `<picture>`) —
no image file, no media-library upload, no external request needed. Product
photos are still missing from the client (see below), so those sections use
the same gold placeholder frame as the original build.

## ⛔ Still needs client info

Same gaps as the rest of the project — each spot is marked with an HTML
comment directly above the relevant markup in its file:

| Item | File |
|---|---|
| Livestream URL | `02-ctas.html` |
| 4 product photos + Etsy listing URLs | `03-shop-latest.html` (links currently fall back to the Etsy store) |
| Instagram / Facebook / Whatnot / Poshmark URLs | `05-follow-us.html` |

Already real/working: logo, Etsy store URL (`02-ctas.html`, `03-shop-latest.html`),
TikTok profile link + official creator embed (`04-tiktok.html`).

## Notes

* Each file repeats the shared base CSS (color variables, reset, fonts) so it
  works regardless of which other sections are on the page or in what order —
  by design, at the cost of some duplicated CSS across files.
* `04-tiktok.html`'s inline `<script>` loads `tiktok.com/embed.js` once and
  shows a "Watch on TikTok" fallback if no video frame appears after 12s —
  same behavior as the original `broadway.js`, scoped to just this section.
* Fonts: Cinzel + Cormorant Garamond from Google Fonts. If your theme doesn't
  already load them, add this to the page's `<head>` (via your theme/plugin's
  header-code option) so the custom fonts actually render:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:wght@500;600;700&display=swap">
  ```
