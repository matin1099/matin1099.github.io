# Verification and performance requirements

## Test matrix (run and report real results)
| Area | Cases / acceptance |
|---|---|
| Static build | pnpm frozen install/check/lint/validate/test/build; out/index and representative locale/detail HTML exist; preview static output without Next server |
| Local CMS | loopback bind only, exact editor origin, fs mode; creating/editing post and asset persist expected real files; no automatic commit or push; JSON profile editing; no remote auth fallback; close both processes |
| CMS security | test disallowed origin and LAN bind not enabled; repo path/media traversal blocked as feasible; no secrets/external auth; no admin entry or Decap JS in production output |
| Locale | saved fa/en, browser fa-IR/en-US/unsupported, malformed storage/blocked JS, explicit deep link no redirection, manual counterpart, missing translation -> section link |
| HTML | correct actual html lang/dir and metadata in source; canonical/base, reciprocal real hreflang; root crawlable, 404 useful |
| Content | invalid schemas rejected, duplicate IDs/slugs/key rejected; dates ISO, Persian date-only correct, future/draft filtered everywhere; Markdown unsafe HTML URLs rejected or sanitized; fixtures excluded |
| Media | local existing/upload preview, safe paths, alt, sizes; referenced optimized assets and PDFs present; draft/unreferenced source assets absent in out; prefix build links correct |
| UI | 320/375/768/1024/1440 widths, en/fa x light/dark/system, both navigation directions, long mixed strings, theme persistence, reduced motion, zoom 200%, keyboard and focus |
| Contact | real approved email displayed/mailto, no form in V1, PDFs only real assets |
| Deployment | PR does not deploy, main checked exact artifact deploy, invalid build preserves existing site; root and /repo/ fixtures; HTTPS and actual custom domain only after owner supplies it |
 
Unit runner covers locale priority, URL construction, schema and publish filters, translation maps, Markdown sanitization, date formatting, asset manifest and base path. E2E with Playwright Chromium baseline, Firefox/WebKit as applicable. Test local CMS without real GitHub credentials and with disposable fixture repo; verify actual Git status and no commit. Manual accessibility review and automated axe; no claims of full WCAG compliance from tool alone. Local static server must model directory URLs and 404 rather than SPA fallback.

## Performance target (not measured)
Production static export, cold mobile cache, fixed reproducible Lighthouse config and pinned version; median of three runs. Test both locale home and representative blog article. Preserve raw reports and actual transferred sizes.
| Metric | Goal |
|---|---|
| Lighthouse Performance | >=95 (aspire 98) |
| Accessibility / SEO / Best Practices | >=95 with manual review |
| LCP lab | <=1.5s target |
| CLS lab | <=0.05 |
| Homepage initial compressed transfer | <=300 KiB target |
| Initial public JS | minimize; record actual Next baseline in M0, set regression budget after prototype (old Astro 30 KiB cap is not valid by default) |
| Field p75 LCP / INP / CLS | <=2.5s / <=200ms / <=0.1, only when actual field traffic is available |
 
Next.js runtime has some baseline JS; do not promise zero JS public bundle. Keep blog and profile components server-rendered at build, local language and theme controls minimal, lazy-load search and optional client features. Fonts self-hosted WOFF2 subsets, media responsive and optimized. No global CMS, Mermaid, analytics, chat or external font runtime. Record any misses and optimize before release or request owner-approved exception with reasoning. No geographic latency/real INP guarantee. Verify performance at actual GitHub Pages deployment as feasible; local lab result isn't a live network result.

## Evidence gates
Save actual check results, screenshot review of both locales/themes, Lighthouse median, asset/bundle report, test failures and scope of untested items. Production release blocked by CMS exposure, broken lang/dir, private data/fixtures, broken links, missing required approved identity/contact, failed static build or unchecked domain. Mark delayed P1/P2 instead of silently promising features.
