# Verification record

## Logo, Instagram and supplied article update (2 November 2026)

- PASS build: pnpm run build emitted 13 static pages, including the published article detail route.
- PASS source selection: PDF text extracted from all three pages; pages 2 and 3 rendered and inspected. Only section C article was adapted. Research, keyword lists, member details and highlight styling excluded. Brand spelling standardized to Tumu & Floo, keyword-heavy wording lightly edited for web readability. No publication date or author invented.
- PASS logo: supplied SVG interpreted as source artwork. New local SVG has eight identically sized petals at 45-degree increments around (32,32), balanced face and equal viewBox padding. Original supplied file remains unchanged. Sized logo loads in top-left brand link, decorative alt within the named home link.
- PASS responsive: home, journal list and article checked at 360, 390, 768 and 1440px; no horizontal overflow. Full article and listing screenshots inspected at 360 and 1440px. Header logo and menu fit on mobile; footer Instagram label wraps into its own row.
- PASS interactions: article listing opens detail; back link returns to Journal; article collection link opens catalog; brand link returns home; homepage article preview opens detail. Mobile menu exposes Instagram label; Escape closes it. Footer Instagram link clicked; destination href verified as https://www.instagram.com/arkamaya.co/ with target=_blank and noopener noreferrer. External Instagram content availability was not verified; a direct fetch was unavailable.
- PASS console: no browser errors during responsive page checks.
- PASS delivery review: existing palette and focus contrast maintained; native labeled Instagram link with 44px target; no rendered highlights or fabricated dates; semantic article headings and readable 760px measure; logo and social glyph serve explicit requested functions; no new animation or dependencies. Original general delivery review remains applicable.

## Revision verified 2 November 2026

This section supersedes the original missing-photo and category-study results below.

- PASS build: pnpm run build emitted 12 pages, exit 0.
- PASS assets: inspected all six supplied JPEGs; integrated the four product photos and blue gingham, retained originals, generated 480px and full-resolution WebP variants. Actual dimensions verified with sharp metadata. No AI-generated product visuals.
- PASS responsive: home screenshots inspected at 360, 390, 768 and 1440px. Catalog, apple detail, journal and about overflow checked at all four widths; full-page screenshots inspected at 390 and 1440. After removing catalog placeholder cards, catalog remeasured at all four widths with no horizontal overflow.
- PASS filters: Charm 0 + empty state; Gelang 1; Keychain 2; Bunga Handmade 1; Aksesori Custom 0 + empty state; Kalung 0 + empty state; Semua 4 and empty state hidden.
- PASS keyboard: Enter selects Keychain and announces 2 photos, Space resets Semua; mobile Menu opens and Escape closes it. Apple detail photo verified complete with nonzero natural width.
- PASS click-through: 37 visible source/destination combinations clicked across homepage, catalog, apple detail, journal and about; each destination produced its H1. Includes hero photo links, four catalog photo links, all six category URLs, featured photos, related photos, back links and footer navigation.
- PASS console: no error log entries after final click-through.
- PASS contrast: formula checks produced ink/pink 9.28:1, cherry/pink 5.20:1, white/cherry 6.55:1, ink/cream 11.48:1, muted text/cream 6.52:1, ink/blue 8.31:1; control border/cream 4.19:1 (above non-text 3:1). Product photos have no overlaid text.
- PASS Hard Gate review: no invented stock/prices/specifications, no decorative slogans in hero/header/footer, native working links/buttons, visible keyboard focus, honest empty states, one light theme, alt text and sized responsive images, eager hero/lazy lower-page photography, no animation loops or dependencies added.
- PASS Purpose Gate: brighter pastel brand surfaces make photos prominent; cherry actions supply contrast; real blue gingham limited to one introduction strip. Revised reasoning recorded in DESIGN.md.
- PASS Liveliness: revised dials ENERGY 2 / RHYTHM 3 / MOTION 1. Photo hero, staggered feature, ledger and compact brand strip have distinct roles; whitespace left intentionally unfilled.
- PASS Craftsmanship review: original image files preserved, no deployment, four descriptive photo previews and three honest category routes. No changed behavior relies on invented product facts.

Limits remain: official names, availability, product specifications, final logo and published articles have not been supplied. Photo captions describe visible content. No performance scores or assistive-technology certification claimed.

## Initial version (1 November 2026)

Executed 1 November 2026. Local production preview: http://127.0.0.1:4322. Development server: http://127.0.0.1:4321.

## Build and browser checks

- PASS: Astro production build emitted 11 static pages; no build errors.
- PASS: local HTTP request returned 200 for homepage.
- PASS: screenshots inspected for home, catalog, Gelang detail, journal, and about at 360, 390, 768, and 1440 CSS pixels. Full-page captures at 390 and 768 covered the complete section layouts. No document horizontal overflow in the measured 360/390/768 matrix. Desktop editorial pages were also measured without overflow.
- PASS: all seven filter buttons clicked. Charm, Gelang, Keychain, Bunga Handmade, Aksesori Custom, Kalung each announce one category; Semua restores six.
- PASS: menu opens and exposes links at 360px; Escape closes it and returns focus to the menu control.
- PASS: 37 source/destination combinations clicked across five page types, deduplicated by destination per page. Each produced a rendered H1, including all six detail routes, all six category query links, home, catalog, journal, and about.
- PASS: homepage CTA opens catalog; both paper links open the corresponding detail; all category ledger links open filtered catalog; story and journal links open their pages.
- PASS: all catalog study links open corresponding detail pages. Gelang related links open Charm, Keychain, and Bunga Handmade; back link returns to catalog.
- PASS: journal empty-state link opens catalog; about CTA opens catalog; header/footer destinations are real rendered pages.
- PASS: browser error log query returned an empty list after the screenshot matrix.
- PASS: final pnpm run build succeeded after setting the pnpm 11 workspace cache and dependency-check configuration. No CLI workaround required for subsequent builds.
- PASS: final 1440px measurements found no overflow on all five page types and exactly one H1 per page. Enter activated the Gelang filter, Space reset Semua, and Tab reached the wordmark with a solid visible focus outline.

## Antislop delivery review

- PASS R-02: website copy has no em dashes.
- PASS R-03: separate phone, tablet and desktop compositions inspected; no measured horizontal overflow. Category and filter controls wrap.
- PASS R-17/R-18/R-36/R-38: no invented stats, testimonials, product facts or published articles; all category studies labeled provisional.
- PASS R-23/R-37: user supplied explicit scrapbook direction, page structure and temporary-wordmark instruction. DESIGN.md records chosen composition and reasons.
- PASS R-24/R-26/R-35: build run and click-through recorded above, all unique destinations on representative page types verified.
- PASS R-25: dark ink/cherry text on cream, pink, and blue paper; cream text on cherry controls. Decorative low-contrast tape/beads carry no information. Full accessibility certification has not been performed.
- PASS R-27: catalog reset and empty message implemented; journal has actual empty state, unknown-page recovery exists, invalid content fails build. Static local content has no asynchronous data-loading state.
- PASS R-28: no filler FAQ.
- PASS R-32/R-39: semantic links/buttons, labeled menu, pressed filter state, live result count, skip link, visible focus styling, Escape handler, reduced-motion CSS. Menu Escape exercised; full screen-reader audit not performed.
- PASS R-33: source and styles authored directly with patches.
- PASS R-34/R-21: single light stationery theme, documented brand reason; no untested alternate theme toggle.
- PASS R-40: no raster hero or unsized media in shipped category studies. Optional photo fields and article cover schema require intrinsic dimensions. No third-party JavaScript. Performance scores and Web Vitals not measured.
- PASS Purpose Gate: palette, typography, gingham, paper shadows, rotations, navigation arrows, spacing and motion have explicit reasons in DESIGN.md; no glass, glow, generic icon pack, or perpetual animation.
- PASS Liveliness: ENERGY 3 / RHYTHM 3 / MOTION 1 recorded; headline-led opening, ledger, gingham letter, and editorial spread create different rhythms.
- PASS Craftsmanship review: no transaction UI, invented inventory, company history or ghost links; reusable layout, local data and validated content schema keep updates straightforward.

## Limits

Real photos, product details, reference graphics, official logo and client Word articles are missing. The article detail template builds but has no approved published article for browser testing. No Lighthouse, field Web Vitals, real-device testing or exhaustive assistive-technology audit was run. Recheck layouts with final long names, images and article content. Google Fonts requires a network connection; readable local fallbacks exist. No production deployment was requested or performed.
