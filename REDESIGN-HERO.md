# Redesign hero handoff
Branch: redesign-hero. No main/production changes authorized or made.
Remote baseline: 210619ec721d3e6fad0c3117653c483f041cbf89.

## Implemented
Cobalt physics hero with 10 draggable/throwable SVG charm placeholders, keyboard throw, motion pause, reduced-motion static fallback and static no-JS markup. Marquee with its own pause control. Primary collection CTA and Instagram ordering CTA. Six collection cards (four original photos, two honestly missing-photo categories), 3 columns desktop / 2 mobile. Sticker category links, handmade value strip, process photo slot, existing journal and business copy, restyled location, sticky mobile navigation, dominant cobalt footer. Existing routes and article content preserved.

## Changed files
- src/pages/index.astro
- src/components/CharmHero.astro (new)
- src/components/Photo.astro (responsive sizes for the product grid)
- src/components/Location.astro
- src/scripts/charm-hero.ts (new)
- src/layouts/Layout.astro
- src/styles/global.css
- src/styles/editorial.css (removed; consolidated into global.css)
- public/images/charms/{star,apple,rabbit,flower,bead,heart}.svg (new)
- public/fonts/bricolage-latin-800.woff2, OFL.txt (new)
- public/vendor/matter-0.20.0.min.js, MATTER-LICENSE.txt (new)
- scripts/check-hero.mjs (new)
- DESIGN.md
- REDESIGN-HERO.md (this file)

## Assets to supply
1. Transparent cutout photos of star, apple, rabbit, flower, bead and a charm (current sixth illustration is a heart). Prefer WebP/AVIF with alpha, about 500–800 px per side, tight crop and consistent lighting. Replace the corresponding SVG reference in CharmHero.astro with an image path; keep dimensions and accessible labels. These must be real product photos.
2. A real photograph of hands assembling accessories, preferably 1200×900 or larger, 4:3 landscape. Replace the explicitly labeled process-slot placeholder.
3. Product photos for Charm and Aksesori Custom cards. Kalung remains in the category navigation and existing route.
4. Prices only if confirmed. No price or WhatsApp number has been invented.

## Run locally in PowerShell
```powershell
cd "C:\Users\User\Documents\Codex\2026-11-01\codex-plugin-marketplace-add-miqdadbadjuber-anti\outputs\tumu-floo"
$env:ASTRO_TELEMETRY_DISABLED = "1"
pnpm install --frozen-lockfile
pnpm dev --port 4322
```
Alternative when the pnpm launcher stalls: `node node_modules/astro/bin/astro.mjs dev --host 127.0.0.1 --port 4322`.

Build and verify:
```powershell
$env:ASTRO_TELEMETRY_DISABLED = "1"
node node_modules/astro/bin/astro.mjs build
node scripts/audit-build.mjs
node scripts/check-hero.mjs
```

## Vercel Preview
Open the deployment associated with branch redesign-hero, or its GitHub commit check. Do not merge into main or promote. This project's previews may require Vercel authentication; the production protection setting was not changed. Exact preview URL and deployment status are supplied in the chat and external review report after deployment.

## Verification performed
- Production build PASS: 13 static pages.
- Link/asset audit PASS: 48 asset references, 205 internal links, zero problems.
- Browser at 375×812 PASS for visual inspection of hero and two-column collection; no horizontal document overflow (scrollWidth 360 inside innerWidth 375, including browser scrollbar).
- Browser at 1440×1000 PASS for visual inspection of oversized hero, settled charms and three-column collection.
- Mobile menu click open, Escape close, animation pause and marquee pause checked in browser.
- Physics/keyboard/pointer lifecycle code PASS: 300 real Matter simulation steps, bounded objects, pause/resume, Enter throw and touch pointer capture/release.
- Reduced-motion code PASS: initial reduced preference creates no physics runner/request and leaves disabled static objects; switching preference tears down active physics. CSS disables marquee, transitions, reveal and smooth scrolling.
- Contrast PASS: white/cobalt 6.62:1; ink/cherry 5.32:1; ink/butter 13.71:1; ink/white 18.88:1.
- A Matter timestep warning observed during the first browser pass was corrected by substepping to at most 16.667 ms. The final real-engine code check passes.
- Browser reduced-motion emulation and final full interaction pass remain UNVERIFIED: Computer Use stopped because it could not reliably determine the current Chrome URL. No further UI automation was attempted after that stop.
- Real-device touch fling and a throttled mobile LCP measurement remain unverified. LCP <2.5 s is a target, not a measured claim.
- Dependency package installation stalled on registry resolution. Matter.js 0.20.0 is instead pinned from the official npm tarball, served locally (83,476 bytes before compression) with MIT license. No new runtime dependency or CDN request.

## Delivery gate evidence and limits
Hard-gate checks PASS within completed scope: audited local links/assets, real content and labeled placeholders, computed AA palette contrast, static hero fallback and native named controls. Complete browser click-through/reduced-motion visual gate is pending due the tool stop above.
Purpose-gate PASS: each main visual and motion decision documented in DESIGN.md.
Liveliness PASS: ENERGY/RHYTHM/MOTION 3/3/3, oversized brand focal point, physical sticker motif and varying section compositions visible in desktop/mobile inspection.
Craftsmanship checks PASS within completed scope: build, static routes, palette checks and real-engine interaction checks. Full browser acceptance is pending; do not describe the unrun checks as passed.
