# Broadway Fine Jewelry — Elementor Template

`broadway-landing.json` is a native Elementor page template (sections /
columns / widgets only — no Elementor Pro, no third-party plugins) rebuilt
from `index.html`. Import it, then fill in the missing client links below.

## Import

1. WordPress Admin → **Templates → Saved Templates → Import Templates**.
2. Upload `broadway-landing.json`.
3. Open the imported template, **Edit with Elementor**, then **Publish** /
   insert it into a page (or use **Export as Template** → apply to a new page).
4. On the page's **Page Attributes**, set the template to **Elementor Canvas**
   (or Elementor Full Width) so the theme header/footer don't box in the design
   — the page is meant to stand alone like `index.html`.
5. Set the page background to black if your theme adds its own content padding/background.

## Widgets used (all native/free)

| Section | Widget(s) |
|---|---|
| Logo | Image |
| CTAs | Icon Box ×2 |
| Section headings | Divider + Heading + Button |
| Shop Our Latest | Image Box + Button ×4 |
| Latest from TikTok | **HTML** (official TikTok embed code) + Button |
| Follow Us | Icon Box ×5 |

Fonts (Cinzel, Cormorant Garamond) are set by name in each widget's Typography
controls — Elementor pulls them from Google Fonts automatically.

## ⛔ Still needs client info (same gaps as the HTML build — see root `README.md`)

| Item | Where to add it |
|---|---|
| Livestream shopping URL | CTA "Shop Our Livestreams" icon-box link |
| 4 product photos | Each Image Box widget → Content → Image |
| 4 Etsy listing URLs | Each product's "Shop on Etsy" button link (currently falls back to the Etsy store link) |
| Instagram / Facebook / Whatnot / Poshmark URLs | Corresponding Icon Box link in Follow Us |

Already filled in (real, client-supplied): logo (pulled from the GitHub repo),
Etsy store URL (CTA, "View more on Etsy", and all 4 product "Shop on Etsy"
buttons), TikTok profile link + official creator embed.

## Notes / known approximations

* Elementor's classic section/column layout is used (not Flexbox Containers)
  for maximum compatibility with any Elementor version.
* Whatnot and Poshmark have no Font Awesome brand glyph, so placeholder icons
  are used (`fa-bag-shopping`, `fa-tag`). Swap for official marks via each
  Icon Box's icon picker (upload SVG icons if you add Elementor Pro, or use
  the Icon widget's custom SVG support).
* The "Shop Our Livestreams" broadcast icon uses `fa-tower-broadcast` as the
  closest Font Awesome match to the custom SVG in the HTML build.
* Decorative divider lines are simplified to straight dividers either side of
  each heading rather than the exact CSS grid layout in `broadway.css`.
