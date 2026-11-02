# Tumu & Floo

Indonesian handmade accessories showcase built with Astro and TypeScript. Static pages, local content, no database, customer accounts, payments or ordering flow.

## Development

Requires Node 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm run dev
pnpm run build
pnpm run audit:build
pnpm run preview
```

Build output: `dist/`. Development normally serves on port 4321. The hoisted dependency layout avoids Windows symlink restrictions.

## Content and layout

- `src/layouts/Layout.astro`: shared metadata, header and footer.
- `src/styles/`: brand layout, mobile breakpoints and article typography.
- `src/data/products.ts`: descriptive photo previews. Availability is unconfirmed.
- `src/components/Photo.astro`: responsive WebP images with alt text and intrinsic dimensions.
- `src/components/Instagram.astro`: requested Instagram profile link.
- `public/images/`: approved source artwork and supplied showcase photos, including responsive WebP variants.
- `src/content/journal/`: Markdown articles. Only `published: true` entries are built.
- `src/content.config.ts`: validated article metadata. Dates remain absent unless supplied.
- `src/pages/`: home, catalog, detail, journal, article, about and 404 routes.
- `scripts/audit-build.mjs`: checks built route links, image references, headings and excluded research/highlight markup.

The supplied PDF article section was edited for web reading. Research notes, personal student details and highlight formatting are excluded. The supplied flower logo was symmetrized without modifying its original source.

## Vercel

Framework: Astro. Root directory: repository root. Build: `pnpm run build`. Install: `pnpm install --frozen-lockfile`. Output: `dist`. Node: `24.x`.

No application secrets are required. Build configuration variables:

- `ENABLE_EXPERIMENTAL_COREPACK=1`: use the package manager version pinned in package.json.
- `ASTRO_TELEMETRY_DISABLED=1`: disable build telemetry.

Use a non-production branch for previews. Connect the repository with Vercel's GitHub integration for automatic preview builds. Do not merge into or deploy the production branch until the owner approves the verified preview. No production release is authorized by this setup.

Never commit `.env*`, `.vercel/`, credential files, dependencies, caches or generated output. `.gitignore` and `.vercelignore` exclude these. Do not put API keys in client code. Google Fonts loads externally with system font fallbacks.

Original camera JPEGs remain local and are excluded from Git and deployment. The bracelet uses responsive AVIF variants; other showcase photos use WebP. Keep both responsive variants when replacing a photo.

## Remaining content considerations

Photo captions are descriptive preview labels, not confirmed inventory. Additional photos and verified details are needed for Charm, Aksesori Custom and Kalung. Final domain-specific canonical URLs and sitemap should be set once the production domain is approved.
