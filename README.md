# Personal Portfolio — Final Engineering Specification v3.0
**Status:** M0 local compatibility proof. M1 and publication await owner review. This supersedes all earlier Astro, Decap online, VPS, Django/FastAPI and custom CMS proposals. Do not mix old instructions with this package.

## Owner-approved decisions
- Public frontend: Next.js App Router and React.
- Content administration: Decap CMS running locally; no custom CMS or online authentication.
- Hosting: GitHub Pages only; no purchased host or persistent remote backend.
- GitHub Actions builds static output when approved commits land on main.
- Independent English and Persian content, browser locale detection at root, manual override, light/dark/system.
- V1 email only; V2 email plus form if separately approved and supported.
- Custom domain owned, exact value pending. Mobile-first business-card presentation, rapid loading.

## Run the M0 proof

Use Node 24.24.0, pnpm 10.34.10 and Git. Browser tests use installed Microsoft Edge via playwright-core. From the workspace root, activate the existing ignored Windows x64 toolchain in each PowerShell session.

```powershell
.\activate.ps1
```

Activation checks both pins and prepends the local tools to that session's PATH. On a fresh checkout, use an existing npm installation to provision the ignored toolchain with `npm install --prefix .tools --save-exact node-win-x64@24.24.0 pnpm@10.34.10`, then run the activation script. If PowerShell blocks the generated pnpm shim, use `pnpm.cmd` for the commands below.

Run the commands from the workspace root. Run the long-running servers separately. Stop them with Ctrl+C before the automated browser tests. The current build is a noindex routing proof. Only apps/web/out is a candidate static artifact. No release workflow is enabled.

## Documents
| Document | Purpose |
|---|---|
| AGENTS.md | Binding repository guidance |
| docs/REQUIREMENTS.md | Scope and acceptance criteria |
| docs/ARCHITECTURE.md | Static rendering, repo structure, locale, SEO |
| docs/CONTENT_AND_CMS.md | Schemas, Decap configuration, local editorial and publish workflow |
| docs/DESIGN_SYSTEM.md | Professional visual identity, UX and accessibility |
| docs/SECURITY_AND_DEPLOYMENT.md | Local security, CI, Pages, domain, recovery |
| docs/TESTING.md | Test cases and performance gates |
| docs/ROADMAP.md | Milestones, handoff and definition of done |
| docs/REFERENCES.md | Official documentation used in revision |

## M0 commands
```bash
pnpm install --frozen-lockfile
pnpm dev          # public site, loopback
pnpm cms          # local Decap UI + local proxy, separate from public site
pnpm check
pnpm lint
pnpm validate:content
pnpm test
pnpm build
pnpm preview      # view actual static output, not next start
pnpm test:e2e
pnpm perf         # static JS inventory and export scan only
```

For project Pages, set `$env:SITE_BASE_PATH='/repo'` before build, preview and tests. Preview at http://127.0.0.1:4173/repo/ or http://127.0.0.1:4173/ for the default build. Clear the variable and rebuild to return to root. The dev server uses port 3000.

## Local CMS proof

Run `pnpm cms` and open http://127.0.0.1:5173/. Click Login (local only), open Local draft, edit Title keeping the M0-DRAFT- prefix, then choose Publish → Publish now. Inspect `.local/fixture/content/draft.json`. Restarting preserves this file. No main workspace content is editable through this collection. Decap's label describes a local save only. Do not enter credentials or private data.

Vite serves the pinned Decap browser distribution. The explicit proxy backend has no remote fallback. The fs proxy uses the disposable Git root at 127.0.0.1:8081 with the editor origin only. Requests without Origin from local programs remain trusted. Keep the fixture tree free of symlinks, avoid untrusted sites and extensions, and never expose either port. The editor CSP blocks eval, so Decap skips its optional browser config schema check. The browser test exercises the actual config. Initial install reports legacy React peer ranges in Decap dependencies. The shell uses the bundled distribution independently of the site's React.

`pnpm test:e2e` creates ignored .local/proof-* directories with isolated Git repos and a staged fixture baseline, then checks a real UI save against that baseline. The content validator checks the seed draft only. See [M0 results](docs/M0_RESULTS.md) for the Lighthouse baseline and dependency findings. Full editorial schemas, media handling, Tailwind design, theme, language detection, and release performance gates belong to later milestones.



## Planned editorial workflow after M3 and M4
Open the local CMS, edit/save content, review changed files, validate, explicitly commit/push approved paths (or make a PR), and let GitHub Actions deploy. CMS saving does not publish automatically. No automatic publishing script or login provider in V1. Your computer can be off after remote deployment. For mobile/writing on another computer in V1, GitHub's own editor is an optional fallback, not the local Decap UI.

## Owner-supplied before launch
GitHub username/repo, domain, exact English/Persian display names, public email (not private), approved biography, experience, education, project details, research/publication records, CV PDFs, verified URLs and optional approved imagery. No invented details and no confidential employer data.

