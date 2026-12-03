/**
 * Broadway Fine Jewelry — landing page renderer.
 * Reads window.BFJ_CONFIG (assets/js/site-config.js) and renders each section
 * into its mount point in index.html. No dependencies.
 *
 * Components: BrandLogo, MainCTAButtons, LatestProducts/ProductCard,
 *             TikTokSection/TikTokEmbed, SocialMediaSection/SocialMediaIcon.
 */
(function () {
  "use strict";

  var cfg = window.BFJ_CONFIG;
  if (!cfg) return;

  /* ---------------------------------------------------------- helpers */

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isUrl(url) {
    return typeof url === "string" && /^https:\/\//i.test(url.trim());
  }

  /**
   * Renders an external link when a verified URL exists, otherwise a
   * non-interactive "coming soon" element with the same look.
   */
  function linkOrPending(url, className, inner, ariaLabel) {
    var label = ariaLabel ? ' aria-label="' + esc(ariaLabel) + '"' : "";
    if (isUrl(url)) {
      return '<a class="' + className + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' + label + ">" + inner + "</a>";
    }
    return '<span class="' + className + ' is-pending" aria-disabled="true" title="Link coming soon">' +
      inner + '<span class="bfj-sr-only"> (link coming soon)</span></span>';
  }

  /* ------------------------------------------------------------ icons */

  var ICONS = {
    chevron: '<svg viewBox="0 0 8 12" aria-hidden="true" focusable="false"><path d="M1.5 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    etsy: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8.559 2.445c0-.325.033-.52.59-.52h7.465c1.3 0 2.02 1.11 2.54 3.193l.42 1.666h1.27c.23-4.728.43-6.784.43-6.784s-3.196.36-5.09.36H6.635L1.521.196v1.37l1.725.326c1.21.24 1.5.496 1.6 1.606 0 0 .11 3.27.11 8.64 0 5.385-.09 8.61-.09 8.61 0 .973-.39 1.333-1.59 1.573l-1.722.33V24l5.13-.165h8.55c1.935 0 6.39.165 6.39.165.105-1.17.75-6.48.855-7.064h-1.2l-1.284 2.91c-1.005 2.28-2.476 2.445-4.11 2.445h-4.906c-1.63 0-2.415-.64-2.415-2.05V12.8s3.62 0 4.79.096c.912.064 1.463.325 1.76 1.598l.39 1.695h1.41l-.09-4.278.192-4.305h-1.391l-.45 1.89c-.283 1.244-.48 1.47-1.754 1.6-1.666.17-4.815.14-4.815.14V2.45h-.05z"/></svg>',
    broadcast: '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="20" cy="20" r="3.6" fill="currentColor" stroke="none"/><path d="M13.6 13.6a9 9 0 0 0 0 12.8M26.4 13.6a9 9 0 0 1 0 12.8"/><path d="M8.7 8.7a16 16 0 0 0 0 22.6M31.3 8.7a16 16 0 0 1 0 22.6"/></svg>',
    gem: '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M9 6h14l5 7-12 14L4 13z"/><path d="M4 13h24M12.5 6 16 13l3.5-7M16 13v14M12.5 6 9.5 13 16 27M19.5 6l3 7L16 27"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>',
    /* Simplified line glyphs (no official icon set available for these two). */
    whatnot: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 21.2 3.4 13a5.4 5.4 0 0 1 0-7.6 5.1 5.1 0 0 1 7.3 0l1.3 1.3 1.3-1.3a5.1 5.1 0 0 1 7.3 0 5.4 5.4 0 0 1 0 7.6Z"/><path d="m6.6 9.4 2.2 4.8 1.8-3.6L12 13l1.4-2.4 1.8 3.6 2.2-4.8" fill="none" class="bfj-knock" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    poshmark: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 21V9a3.5 3.5 0 1 1 3.5 3.5h-1.5"/><path d="M14.5 3v12a3.5 3.5 0 1 1-3.5-3.5h1.5"/></svg>'
  };

  /* -------------------------------------------------------- components */

  function BrandLogo(brand) {
    var l = brand.logo;
    return '<a href="./" aria-label="' + esc(brand.name) + ' home"><picture>' +
      '<source srcset="' + esc(l.webp) + '" type="image/webp">' +
      '<img src="' + esc(l.png) + '" width="' + l.width + '" height="' + l.height + '" alt="' + esc(l.alt) + '" fetchpriority="high" decoding="async">' +
      "</picture></a>";
  }

  function MainCTAButtons(ctas, links) {
    return ctas.map(function (cta) {
      var inner =
        '<span class="bfj-cta__icon bfj-cta__icon--' + esc(cta.icon) + '">' + ICONS[cta.icon] + "</span>" +
        '<span class="bfj-cta__text"><span class="bfj-cta__label">' + esc(cta.label) + "</span>" +
        (cta.sublabel ? '<span class="bfj-cta__sub">' + esc(cta.sublabel) + "</span>" : "") +
        "</span>" +
        '<span class="bfj-cta__arrow">' + ICONS.chevron + "</span>";
      var aria = cta.label + (cta.sublabel ? " – " + cta.sublabel : "") + " (opens in a new tab)";
      return linkOrPending(links[cta.linkKey], "bfj-cta", inner, aria);
    }).join("");
  }

  function SectionHeading(id, title, link) {
    var right = link
      ? '<div class="bfj-head__right"><span class="bfj-head__line" aria-hidden="true"></span>' +
        linkOrPending(link.url, "bfj-textlink", esc(link.label) + ICONS.chevron, link.label + " (opens in a new tab)") +
        "</div>"
      : '<div class="bfj-head__right bfj-head__right--nolink"><span class="bfj-head__line" aria-hidden="true"></span></div>';
    return '<div class="bfj-head">' +
      '<span class="bfj-head__line bfj-head__line--lead" aria-hidden="true"></span>' +
      '<h2 class="bfj-title" id="' + id + '">' + esc(title) + "</h2>" +
      right + "</div>";
  }

  function ProductCard(p, storeUrl) {
    var url = isUrl(p.url) ? p.url : storeUrl; // fall back to the Etsy store
    var linked = isUrl(url);
    var media = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="400" height="300">'
      : '<div class="bfj-card__placeholder" role="img" aria-label="Product photo coming soon">' + ICONS.gem + "<span>Photo coming soon</span></div>";

    var shopInner = "Shop on Etsy" + ICONS.chevron;
    var shop = linked
      ? '<a class="bfj-card__shop is-stretched" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="Shop ' + esc(p.name) + ' on Etsy (opens in a new tab)">' + shopInner + "</a>"
      : linkOrPending(null, "bfj-card__shop", shopInner);

    return '<li><article class="bfj-card' + (linked ? " is-linked" : "") + '">' +
      '<div class="bfj-card__media">' + media + "</div>" +
      '<div class="bfj-card__body">' +
      '<h3 class="bfj-card__name">' + esc(p.name) + "</h3>" +
      '<p class="bfj-card__price"><span class="bfj-sr-only">Price: </span>' + esc(p.price) + "</p>" +
      shop + "</div></article></li>";
  }

  function LatestProducts(products, links) {
    return SectionHeading("bfj-latest-title", "Shop Our Latest", { label: "View more on Etsy", url: links.etsyStore }) +
      '<ul class="bfj-products">' + products.map(function (p) { return ProductCard(p, links.etsyStore); }).join("") + "</ul>";
  }

  /** Official TikTok embed markup — creator profile (client-supplied) or individual videos. */
  function TikTokEmbed(t) {
    var videos = (t.videos || []).filter(function (v) { return v && isUrl(v.url); }).slice(0, 3);
    if (videos.length) {
      return '<div class="bfj-tiktok__videos">' + videos.map(function (v) {
        var id = (v.url.match(/\/video\/(\d+)/) || [])[1] || "";
        return '<blockquote class="tiktok-embed" cite="' + esc(v.url) + '" data-video-id="' + esc(id) + '" style="max-width:605px; min-width:288px;">' +
          '<section><a target="_blank" rel="noopener noreferrer" href="' + esc(v.url) + '">Watch on TikTok</a></section></blockquote>';
      }).join("") + "</div>";
    }
    // Client-supplied creator embed, attributes preserved verbatim.
    return '<blockquote class="tiktok-embed" cite="https://www.tiktok.com/@' + esc(t.username) + '" data-unique-id="' + esc(t.username) +
      '" data-embed-from="embed_page" data-embed-type="creator" style="max-width:780px; min-width:288px;">' +
      '<section><a target="_blank" rel="noopener noreferrer" href="https://www.tiktok.com/@' + esc(t.username) + '?refer=creator_embed">@' + esc(t.username) + "</a></section>" +
      "</blockquote>";
  }

  function TikTokSection(t) {
    return SectionHeading("bfj-tiktok-title", "Latest from TikTok", { label: "Follow on TikTok", url: t.profileUrl }) +
      '<div class="bfj-tiktok__frame">' +
      '<div class="bfj-tiktok__embeds">' + TikTokEmbed(t) + "</div>" +
      '<div class="bfj-tiktok__fallback" role="status"><p>Our TikTok feed couldn’t load here.</p>' +
      '<a class="bfj-btn-outline" href="' + esc(t.profileUrl) + '" target="_blank" rel="noopener noreferrer">Watch on TikTok' + ICONS.chevron + "</a></div>" +
      "</div>" +
      '<div class="bfj-follow">' +
      linkOrPending(t.profileUrl, "bfj-btn-outline", "Follow @" + esc(t.username) + ICONS.chevron, "Follow @" + t.username + " on TikTok (opens in a new tab)") +
      "</div>";
  }

  function SocialMediaIcon(s) {
    var inner = '<span class="bfj-social__ring">' + (ICONS[s.id] || "") + "</span>" +
      '<span class="bfj-social__label">' + esc(s.label) + "</span>";
    return "<li>" + linkOrPending(s.url, "bfj-social__item", inner, s.label + " (opens in a new tab)") + "</li>";
  }

  function SocialMediaSection(social) {
    return SectionHeading("bfj-follow-title", "Follow Us", null) +
      '<ul class="bfj-social">' + social.map(SocialMediaIcon).join("") + "</ul>";
  }

  /* -------------------------------------------- TikTok script loader */

  /**
   * Loads https://www.tiktok.com/embed.js exactly once per page.
   * - Reuses an existing <script> tag if the host page already has one.
   * - Re-running (e.g. after re-render) re-scans by re-inserting the
   *   script only when TikTok's global isn't available to re-render.
   * - Shows the fallback if the script fails or no iframe appears.
   */
  function initTikTok(root, t) {
    var section = root.querySelector(".bfj-tiktok");
    if (!section) return;
    var SRC = t.embedScript;

    function showFallback() {
      if (!section.querySelector(".bfj-tiktok__embeds iframe")) section.classList.add("is-fallback");
    }

    var existing = document.querySelector('script[src="' + SRC + '"]');
    if (existing && window.__bfjTikTokLoaded) return; // already initialised on this page

    if (!existing) {
      var s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      s.onload = function () { window.__bfjTikTokLoaded = true; };
      s.onerror = showFallback;
      document.body.appendChild(s);
    } else {
      window.__bfjTikTokLoaded = true;
    }

    // If the embed hasn't produced an iframe after a grace period, fall back.
    window.setTimeout(showFallback, 12000);
  }

  /* -------------------------------------------------------------- mount */

  function mount(selector, html) {
    var el = document.querySelector(selector);
    if (el) el.innerHTML = html;
    return el;
  }

  function render() {
    var root = document.querySelector(".bfj");
    if (!root || root.getAttribute("data-rendered") === "true") return;

    mount("[data-bfj='logo']", BrandLogo(cfg.brand));
    mount("[data-bfj='ctas']", MainCTAButtons(cfg.ctas, cfg.links));
    mount("[data-bfj='latest']", LatestProducts(cfg.products, cfg.links));
    mount("[data-bfj='tiktok']", TikTokSection(cfg.tiktok));
    mount("[data-bfj='social']", SocialMediaSection(cfg.social));

    root.setAttribute("data-rendered", "true");
    initTikTok(root, cfg.tiktok);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
