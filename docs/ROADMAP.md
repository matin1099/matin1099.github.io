# Implementation roadmap

## M0 — bootstrap and compatibility proof (start here)
- Inspect repo, identify old specs. Pin compatible Next/React/Node/pnpm and Decap/proxy. Create workspace structure and commands, lockfile. Establish content validation and initial test runner.
- Minimal Next App Router static export at root and /repo/ prefix with localhost preview; record initial JS baseline and limitations. Verify both lang/dir via selected routing strategy.
- Minimal local-only Decap editor proof in disposable fixture content repo, fs mode, explicit bind/origin, and verify actual files changed but Git HEAD unchanged. Test generated export contains no CMS, draft data or unapproved media. Document exact startup commands.
Gate: install/check/build/test runs, local CMS edit proof recorded, base path valid and no external service/accounts. Stop for owner review.

## M1 — design and bilingual foundation
- Implement semantic design system, self-hosted fonts, responsive header/footer, root gateway, locale routes, correct lang/dir, theme system.
- Home/about/contact using confirmed or local-only fixture data. Design proof en/fa x light/dark, mobile/desktop; test no JS and storage errors.
Gate: screenshots, no overflow, owner visual direction approval.

## M2 — portfolio, CV & structured content
- Typed content readers/schema, project detail/list, experience, education, research, CV and print. Use only approved records; PDFs if available.
- Independent translation keys, published filter, media manifest and metadata, links.
Gate: validated content, generated HTML both locales, draft/fixture leak tests, accessible layouts.

## M3 — technical blog + full CMS
- Blog lists/details, safe Markdown/Shiki/KaTeX, TOC, dates, copy code, tags and counterparts. SEO canonical/alternates, sitemap, robots, OG and 404.
- Full local Decap config for both languages and structured content; verify field parity, media uploads/preview, draft, edit and deletion with fixture data; document review and explicit Git publication.
Gate: owner can create a post without changing code; CMS saves locally, explicit Git publishing required. No remote OAuth/admin deployment. Test no private/draft output.

## M4 — production CI and release
- Configure CI + Pages workflow, link and output validation, unit/e2e/perf; no secrets/deploy on PR. Confirm owner input, domain/repo, verified content/email and CV.
- After owner approval push/deploy to GitHub default URL, test actual publish and failed build behavior; verify real links/photos/email, en/fa pages, actual 404 and no admin route. Run static performance and record.
- Configure supplied custom domain, verify ownership, HTTPS, base/origin, mobile network QR scan; test after deployment.
Gate: owner approvals, measured performance (or explicit exceptions), no hidden ongoing costs or runtime host.

## M5 — optional enhancements
- P1 localized RSS, Pagefind search (verify Persian), safe diagrams, related content. Introduce only after performance review.
- P2 form/email under explicit external service approval; privacy/security and availability; analytics only if approved.

## Definition of done
Tests actually run, commands and results recorded, docs updated, visual checks both locales/themes, no unrelated changes, known limitations and missing data stated. No claim of live launch without checking URL. New variables or material architecture deviation requires approval. Make small reviewable commits only when authorized.
