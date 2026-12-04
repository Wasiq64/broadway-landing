/**
 * Broadway Fine Jewelry — landing page content & links.
 *
 * This is the ONLY file that needs editing to add client assets/URLs.
 * The page renders entirely from this object; no markup changes required.
 *
 * Rules:
 *  - Leave a URL as null when the official link is not yet confirmed.
 *    The matching button/link renders in a "link coming soon" state
 *    (visible, but not clickable) instead of pointing somewhere invented.
 *  - Product `image` paths are relative to index.html. Leave null to show
 *    the gold placeholder frame.
 *  - TikTok `videos`: add up to three real video URLs to switch the TikTok
 *    section from the creator-profile embed to three individual video embeds.
 *
 * STATUS (see README.md for the full checklist):
 *  ✅ TikTok profile URL + creator embed (supplied by client)
 *  ✅ Logo (supplied by client)
 *  ✅ Etsy store URL (supplied by client)
 *  ✅ 4 product photos (supplied by client)
 *  ⛔ Livestream URL, Etsy listing URLs per product,
 *     Instagram, Facebook, Whatnot, Poshmark URLs — MISSING
 */
window.BFJ_CONFIG = {
  brand: {
    name: "Broadway Fine Jewelry",
    logo: {
      webp: "assets/img/broadway-logo.webp",
      png: "assets/img/broadway-logo.png",
      width: 501,
      height: 607,
      alt: "Broadway Fine Jewelry"
    }
  },

  links: {
    etsyStore: "https://www.etsy.com/shop/BroadwayFineJewelry?etsrc=sdt", // ✅ supplied by client
    livestream: null   // ⛔ MISSING — client's livestream shopping destination
  },

  ctas: [
    {
      id: "etsy",
      icon: "etsy",
      label: "Shop Our Etsy",
      sublabel: null,
      linkKey: "etsyStore"
    },
    {
      id: "livestream",
      icon: "broadcast",
      label: "Shop Our Livestreams",
      sublabel: "New Inventory Releases",
      linkKey: "livestream"
    }
  ],

  products: [
    {
      name: "14K Yellow Gold Diamond Heart Pendant",
      price: "$495.00",
      image: "assets/img/products/heart-pendant.png", // ✅ supplied by client
      url: null    // ⛔ MISSING — Etsy listing URL (falls back to Etsy store)
    },
    {
      name: "14K Two-Tone Gold Emerald & Diamond Ring",
      price: "$895.00",
      image: "assets/img/products/emerald-diamond-ring.png", // ✅ supplied by client
      url: null
    },
    {
      name: "14K Yellow Gold Rope Bracelet",
      price: "$1,250.00",
      image: "assets/img/products/rope-bracelet.png", // ✅ supplied by client
      url: null
    },
    {
      name: "14K Two-Tone Gold Guadalupe Pendant",
      price: "$299.00",
      image: "assets/img/products/guadalupe-pendant.png", // ✅ supplied by client
      url: null
    }
  ],

  tiktok: {
    username: "broadwayfinejewelry",
    profileUrl: "https://www.tiktok.com/@broadwayfinejewelry",
    embedScript: "https://www.tiktok.com/embed.js",
    // Optional: real TikTok video URLs, e.g.
    // { url: "https://www.tiktok.com/@broadwayfinejewelry/video/1234567890123456789" }
    // When this list is empty the official creator-profile embed is shown.
    videos: []
  },

  social: [
    { id: "instagram", label: "Instagram", url: null }, // ⛔ MISSING
    { id: "tiktok",    label: "TikTok",    url: "https://www.tiktok.com/@broadwayfinejewelry" },
    { id: "facebook",  label: "Facebook",  url: null }, // ⛔ MISSING
    { id: "whatnot",   label: "Whatnot",   url: null }, // ⛔ MISSING
    { id: "poshmark",  label: "Poshmark",  url: null }  // ⛔ MISSING
  ]
};
