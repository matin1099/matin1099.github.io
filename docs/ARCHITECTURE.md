# Architecture — Next.js static export + local Decap

## System model
```mermaid
flowchart LR
  U[Owner] --> C[Decap CMS on localhost]
  C --> P[Decap proxy fs mode on loopback]
  P --> F[Local Markdown / JSON / media]
  F -->|Review, commit and push| G[GitHub repository]
  G -->|main push| A[Actions validate and build]
  A --> N[Next.js static out/]
  N --> H[GitHub Pages / custom domain]
  H --> V[Visitors]
```
Git repository is the content store. CI runs only at publication, not per visitor. No network content fetches required on public page visits. Decap local instance and local proxy stop when owner closes them; Pages remains online. Server Components execute during build. Git CLI/credential manager handles authorized pushes, not CMS login. The system has no remote app/database/auth server.

## Stack
Next.js App Router, React, TypeScript strict, Tailwind CSS, pnpm; Decap CMS (React-based, installed locally) and decap-server proxy; use a minimal Vite editor shell only to serve existing Decap UI, not build a custom CMS. Markdown and JSON with shared Zod schemas, build-time Shiki and KaTeX, local fonts. Pagefind/RSS P1. Vitest or equivalent unit runner, Playwright, Lighthouse CI. Pin compatible supported versions after checking current docs, not guessed version numbers. No additional network service.

## Repository layout
```text
apps/
  web/
    src/
      app/
        (gateway)/layout.tsx
        (gateway)/page.tsx
        [locale]/layout.tsx
        [locale]/page.tsx
        [locale]/about/page.tsx
        [locale]/experience/page.tsx
        [locale]/projects/page.tsx
        [locale]/projects/[slug]/page.tsx
        [locale]/research/page.tsx
        [locale]/blog/page.tsx
        [locale]/blog/[slug]/page.tsx
        [locale]/cv/page.tsx
        [locale]/contact/page.tsx
      components/
      i18n/{en,fa}.json
      lib/{site-config,urls,locale,content}.ts
      styles/
    public/                  # only safe static assets; generated approved media ignored
    next.config.ts
  cms/
    index.html               # local Decap entry, optional /admin alias only on local editor
    src/main.ts
    public/config.yml
    vite.config.ts
packages/content/            # schemas/reader/publication and asset rules
content/
  blog/{en,fa}/
  projects/{en,fa}/
  experience/{en,fa}/
  education/{en,fa}/
  research/{en,fa}/
  profile/{en,fa}.json
  settings.json
media/                       # approved original editorial assets, not directly public
scripts/                     # validation, asset preparation, output checks
tests/{unit,e2e}/
.github/workflows/{ci,deploy}.yml
docs/
AGENTS.md
README.md
pnpm-workspace.yaml
pnpm-lock.yaml
package.json
.env.example
.gitignore
```
Keep workspace root as Decap working directory; schema and CMS paths use repository-relative paths, not apps/cms-relative paths. Prefer one repo over separate repositories. Do not create sharing package unless actually reused. Build output apps/web/out only. Local CMS has no production deployment.

## Static Next rules
Illustrative config:
```ts
import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.SITE_BASE_PATH || '',
};
export default config;
```
Configure env with validated base and site origin, not guessed domain. Use generateStaticParams for locales and published slugs; dynamicParams false where supported. Never use request-time cookies/headers, rewrites, redirects, middleware/proxy, ISR, SSR, Server Actions, runtime POST route handlers, Draft Mode or cache options incompatible with export. Generate static metadata and static feeds/sitemap using supported APIs or build script. Use static preview server for out, not next start. Use root user repo (<owner>.github.io) if available to simplify paths; support project prefix /repo/ and custom domain root. Next Link handles basePath; raw href, CSS URL, image/PDF paths and metadata require shared base-aware URL resolution; never double-prefix. Test both configurations. Use static generated WebP/AVIF with sizes/width/height or compatible custom loader; no default Next image optimization server.

## Locale architecture
Root static gateway uses a tiny client initializer: valid saved explicit preference > first supported primary language tag in navigator.languages > en. Only at /. Use location.replace to avoid back loop; retain actual en/fa links and brief bilingual text without JS or storage. Explicit /en/... or /fa/... never redirects based on browser. Save manual choice with storage errors handled. Switch links to real translated page if available, otherwise localized notice plus section link, not fake URL. Store ISO date-only or UTC timestamps; use locale display fa-IR-u-ca-persian and en, never shift date-only due to local time zone.

Actual html lang/dir in each localized document, not just a wrapper. Use separate root layouts (gateway group and [locale]) as supported by installed Next release; if static 404 handling conflicts, implement alternate explicit locale root groups, not a client-only lang/dir mutation. Validate generated HTML. Root switching may be a full navigation; acceptable for small static site. UI text in dictionaries. Mixed Persian/English, URLs, code/math LTR isolated. Ensure no forced or fake translation.

## SEO
Every published localized page has unique title/description, canonical actual origin/base and reciprocal hreflang only for real counterparts. Homepage x-default points to gateway; no article alternate when translation absent. Sitemap/feeds/list/index use same filtered published data. Preview use noindex metadata until public launch, avoid invented origin; require real site origin before deployment. Social preview asset from approved site identity. Build useful 404 with links to both locales; test actual Pages 404 after launch. Public search index P1 must exclude CMS, drafts, navigation noise where appropriate. No analytics V1.
