# AGENTS.md — Matin Nosraty Portfolio
Specification v3.0 | 2026-12-26 | Owner-approved architecture, not implemented.

## Mission
A premium, very fast, bilingual AI/ML engineering personal website worthy of a business-card QR code. Preserve local ownership of all content, source and publishing.

## Read before modifying code
README.md; docs/REQUIREMENTS.md; docs/ARCHITECTURE.md; docs/CONTENT_AND_CMS.md; docs/DESIGN_SYSTEM.md; docs/SECURITY_AND_DEPLOYMENT.md; docs/TESTING.md; docs/ROADMAP.md.

## Non-negotiable
- Next.js App Router, TypeScript strict, static export, React, pnpm, GitHub Pages, GitHub Actions. Tailwind CSS proposed and selected for V1 unless owner agrees otherwise.
- Local Decap CMS (already React-based), not a custom CMS. Separate local editor host and local Decap proxy; use fs mode. No public /admin app. CMS saves local files; explicitly review, commit and push through standard Git workflow. Do not imply the CMS Save/Publish button deploys. No external OAuth, PAT in browser, paid hosting, persistent remote server, Django/FastAPI, database, SSR, ISR, Server Actions or POST APIs.
- English and Persian routes independently published. Browser language detection only at root; explicit route always respected. RTL/LTR actual HTML dir/lang. System/light/dark theme. V1 email only, V2 optional form via approved service, not Pages itself.
- Fixed goal: no new paid hosting or service, assume GitHub Free public repository. Do not enable billing, VPS or third-party auth. Domain not provided.
- Real owner-approved biography, contact, CV, public project/research information only. Development fixtures must be labeled and excluded from production. Never commit confidential project information, sensitive documents, or private drafts/assets to a public repo, even on another branch.
- Source and media in Git; static output only; no CMS or drafts or unused media in deployed artifact. Use sanitized Markdown, not arbitrary MDX/raw HTML.
- Performance targets in docs/TESTING.md; public page must not import CMS runtime. No fake results or invented claims of deployment.

## Working method
1. Inspect existing files before scaffold. Preserve unrelated work and do not overwrite prior changes. If earlier Astro/Django specs exist, treat them as superseded, flag conflicts.
2. Read official version-specific documentation before selecting dependencies or features; pin compatible maintained Node LTS (Decap proxy requires at least Node 20; choose supported LTS), pnpm, Next, React, Decap and proxy versions. Proxy must support local-only binding and origin restriction (>=3.11.6). Commit lockfile.
3. Complete one milestone at a time; run relevant checks and report actual output, decisions and gaps. Do not launch production until owner approves.
4. Use typed schemas, safe links, reusable components, logical CSS, minimal client JS. Prefer Server Components at build time. Use only static-export-compatible Next.js APIs. No runtime backend workarounds.
5. Do not add production email/domain/CV/social links without owner approval; omit missing links or use development-only placeholders. Do not silently change approved content.
6. Do not change DNS, create repos, push, publish or configure external accounts without approval. Never use force push or git add -A in editorial scripts; stage reviewed paths only.
7. Keep docs/current setup and script interfaces synchronized. No speculative abstractions or unnecessary dependencies.
8. For each UI milestone verify both locales, both themes, mobile/desktop, keyboard and no-JS fallback where applicable. Do not claim passing tests that were not run.

## Expected commands (implement in M0/M3)
pnpm dev; pnpm cms; pnpm check; pnpm lint; pnpm test; pnpm validate:content; pnpm build; pnpm preview; pnpm test:e2e; pnpm perf.
Optional pnpm publish:check is a read-only content-diff/validation assistant; no implicit Git staging, committing or pushing.
