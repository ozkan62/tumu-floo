# Redesign B handoff

## Repository safety
- Branch: experiment/immersive-editorial-b
- Working directory: outputs/tumu-floo-editorial-b
- Production baseline: main at 210619ec721d3e6fad0c3117653c483f041cbf89.
- Local baseline: bf7f816, the same stable source before Redesign A.
- Redesign A working tree remains on redesign-hero at d9d4bba, clean.
- No changes to main, production deployment, project settings, domains or environment variables.
- Existing local and remote histories differ. Source commits are published through the authenticated GitHub connector, with a new branch and no force push.

## Implementation
Four connected scenes: introductory headline and real product cutout; moving condensed typography behind the keychain; a gingham-backed brand reveal; collection title and natural release into the editorial photo collection. The hero has no white print frame or product caption.
Desktop scroll track 340svh, mobile 260svh (minimum 1600px), with two moving words instead of four.
CSS and small TypeScript modules only. No WebGL, GSAP, video, physics library, autoplay sound, or third-party media dependency.
Outer motion follows scroll targets with short frame-rate-independent damping (105ms desktop / 80ms mobile). The frame loop stops once settled; native scrolling stays untouched. Quintic word arcs ease into and out of the center dwell, while blush and gingham fade to paper before the collection. The nested CSS pendulum retains its original sway, bob and perspective settings. Both motions pause outside the viewport or stop in reduced-motion/static mode.
A visible keyboard-operable reduced-motion control switches to a static composition. The system preference also activates static mode and hides the motion control.
Failed image loads show a labeled fallback; no-JavaScript renders a composed static cutout hero with visible navigation.

## Content and routes
Preserved actual working routes /katalog/, /katalog/[slug]/, /journal/, /journal/[id]/ and /tentang/.
The brief's /koleksi and /jurnal spellings were treated as descriptive names rather than instructions to break existing URLs.
Homepage shows Bouquet, Bracelet, Keychain and Keychain karakter. Unphotographed categories remain in category navigation, not in the featured photo collection.
The existing article, product data, business copy, logo, Instagram link and location remain.
No invented price, stock, author, dates, testimonials, WhatsApp number, ordering CTA, cart or checkout.

## Comparison
Production: static pastel homepage with two hero photos and a smaller featured pair.
Redesign A: saturated cobalt, chunky typography, sticker grid and draggable illustrated charms.
Redesign B: paper/blush surfaces, real product photography, editorial serif and condensed animated words, gingham layers, asymmetric collection and scroll-controlled choreography.

## Changed and added files
- src/pages/index.astro
- src/layouts/Layout.astro
- src/components/Photo.astro
- src/components/ImmersiveHero.astro (new)
- src/components/EditorialCollection.astro (new)
- src/scripts/scroll-story.ts (new)
- src/scripts/story-motion.ts (new)
- src/styles/global.css (external font import removed)
- src/styles/immersive.css (new shared overrides and story styling)
- public/fonts/anton.woff2, dm-sans.woff2, fraunces.woff2 (new)
- public/fonts/anton-OFL.txt, dmsans-OFL.txt, fraunces-OFL.txt (new)
- scripts/test-story.mjs (new)
- DESIGN.md
- REDESIGN-B.md

## Run locally
```powershell
cd "C:\Users\User\Documents\Codex\2026-11-01\codex-plugin-marketplace-add-miqdadbadjuber-anti\outputs\tumu-floo-editorial-b"
$env:ASTRO_TELEMETRY_DISABLED="1"
pnpm install --frozen-lockfile
pnpm dev --port 4326
```
The existing built preview is served at http://127.0.0.1:4324/. Port 4326 avoids that server and the local-only QA fixture server on 4325.
If the pnpm launcher stalls, use:
`node node_modules/astro/bin/astro.mjs dev --host 127.0.0.1 --port 4326`.

Build and checks:
```powershell
$env:ASTRO_TELEMETRY_DISABLED="1"
node node_modules/astro/bin/astro.mjs build
node scripts/audit-build.mjs
node scripts/test-story.mjs
```

## QA evidence
- Production build PASS: 13 static pages.
- Asset/link audit PASS: 36 asset references and 191 internal links, zero problems.
- Scroll mapping PASS: 2002 sampled desktop/mobile positions; finite and continuous transforms, deterministic forward/reverse results, clamped boundaries, mobile complexity cap, no simultaneous brand/collection title visibility.
- Browser visual checks PASS at 360x800, 390x844, 768x1000, 1024x1000 and 1440x1000. No document horizontal overflow.
- Scroll sequence and reverse scroll PASS in browser: scene 02 to 03 and back to 02, product remains visible, final title no longer overlaps the brand panel.
- Depth hierarchy PASS: moving words visibly behind the foreground photo on desktop and mobile.
- Native viewport scrolling PASS: no preventDefault, wheel handler, gesture capture or scroll position override in the story code.
- Navigation PASS: mobile menu opens and closes with Escape; four product detail links open their expected headings; all six category links and seven filter states tested; real article, about route and location anchor tested.
- Keyboard PASS: Enter toggles static/animated mode; focused button has a visible solid outline.
- Local font and hero image loading PASS in browser.
- No-JS fixture PASS: zero script elements; heading, real photo and ordinary browsing links remain.
- Image-failure fixture PASS: a real missing-image request hides the failed image and shows the labeled fallback.
- Reduced-preference fixture PASS: page-world matchMedia is injected before the app script to exercise the system-preference branch; track becomes static, view height equals track height, motion control is hidden. This simulates the preference, rather than changing the operating system setting. The CSS reduced-motion rules are present; native OS/browser preference emulation was not separately available.
- Browser console PASS on the normal route: no errors/warnings. The intentional missing-image fixture produces an expected 404 and is separate from normal usage.
- Contrast PASS: navy/paper 9.42:1; navy/blush 7.73:1; navy/powder 5.52:1; navy/butter 7.98:1; paper/cherry 4.91:1.
- Screenshots saved in outputs/redesign-b-review: arrival at each requested width, desktop words/reveal/final hero/collection, mobile words/reveal/collection, reduced preference, no-JS and image fallback.
- Physical phone touch gestures and hardware performance have not been measured; viewport scrolling was tested through the browser controls.

## Delivery gate
- Hard Gate PASS: source/build audits, verified real content and links, no missing preview assets, AA palette checks, responsive inspection, native named controls, keyboard operation and static failure fallbacks. No fabricated metrics or ecommerce features.
- Purpose Gate PASS: visual and motion decisions have one-line reasons in DESIGN.md; gingham and print framing relate to supplied brand assets.
- Liveliness PASS: explicit 2/3/3 dials, product focal point, editorial type, varied section composition and meaningful reversible scroll motion.
- Craftsmanship PASS within recorded test scope: working routes, real imagery, two mobile words, 5 responsive widths, tested empty categories, simulated reduced preference and failed image. Native OS preference and physical phone checks remain stated limitations.

## Assets
The hero now uses transparent keychain-cutout-720.webp and keychain-cutout-1200.webp, prepared from the supplied product photograph with the built-in ImageGen editor. White background inside the hardware openings is also removed. See KEYCHAIN-CUTOUT.md for the edit prompt, asset metadata and revision checks.
The Driftlab reference and its remote media were not copied into the deployable project.

## Preview publication
Only publish this branch as a Vercel Preview. Do not merge or promote.
The exact remote commit, deployment URL and HTTP result are recorded in outputs/redesign-b-review/RESULT.md after upload. Existing preview authentication is retained.
