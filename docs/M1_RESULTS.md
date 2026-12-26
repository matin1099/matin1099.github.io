# M1 design and internationalization · 2026-12-26

The owner-authorized initial Git commit is `7caeb6f` (Bootstrap static portfolio and local Decap CMS). This review covers the M1 working tree. The additional milestone work remains local and uncommitted for owner review. The technical debt register is staged as the sole indexed M1 file.

**Review status:** The owner approved all nine visual and functional checklist items. The M1 roadmap gate covers the approved design, screenshots and responsive reflow. The 1.5 s mobile LCP target is tracked separately as a release performance gap.

## Final M1 regression

The final pass used Node 24.24.0, pnpm 10.34.10 and the installed Edge. Type checking, lint (31 files), fixture validation and both unit tests passed. The full frozen offline install passed for all three projects after explicitly selecting the store recorded by the existing installation. The first invocation selected a different store and stopped at pnpm's module-purge guard.

| Check | Final result |
|---|---|
| Production export and inventory at `/` and `/repo/` | Both built successfully and passed the artifact allowlist and forbidden-marker check. The default root export was restored. The 107 root artifact files shared zero SHA-256 digests with the 97 local editor files. |
| M0 static and CMS browser regressions at both bases | Passed. Direct locale HTML and gateway links worked, and excluded routes and assets returned 404. Decap saved the disposable draft while preserving its staged baseline and refs. The editor and proxy listened only on loopback. Wrong origin returned 403 and an outside path returned 422. |
| M1 browser regressions at both bases | Passed. Includes locale and theme selection and persistence, failed storage, no-JS fallback, keyboard skip and focus, reduced motion, local fonts, metadata, active navigation, and reflow at 320, 375, 768, 1024 and 1440 CSS pixels. Axe reported zero violations across the audited routes and themes at each base. |
| 200% zoom reflow and mixed text | Passed in both locales and themes at both bases. The regression suite modeled zoom with a 512 × 450 CSS viewport at device scale factor 2. A separate disposable Edge profile used native tab zoom and confirmed the viewport changed from 1024 to 512 CSS pixels at 200%. Runtime-only Persian prose and a long isolated English token wrapped without horizontal overflow. The regression suite also checked the directory card and keyboard focus at the skip link. |
| Lifecycle checks at both bases | Passed for successful navigation, an intentional failure, a timeout and a preview port conflict. The harness observed the owned Edge process exit and its context empty. The preview stopped accepting requests, and a conflicting listener was preserved. |

Final root screenshots are under `.local/m1/final-root` and include sixteen captures across both locales and themes. The initial sandboxed browser attempts failed with a loopback WebSocket permission error. The verified runs used approved loopback access.

The 2,310-byte untracked file named `trap and local Decap CMS<U+F022>` contains an ANSI-colored Git diffstat. After stripping color escapes, its contents exactly match the diffstat of bootstrap commit `7caeb6f` (40 files and 8,542 insertions). It appears to be saved terminal output and was left in place.

## Final mobile performance

Lighthouse 13.0.1, headless Edge 159, default mobile simulated throttling (150 ms RTT, 1,638.4 kbps, 4× CPU slowdown). All 12 root-preview audits completed. Values are medians of three cold runs for each locale and delivery mode.

| Preview | Locale | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Total byte weight |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Raw | English | 88 | 100 | 100 | 60 | 3,979 ms | 0 | 27 ms | 534,369 B |
| Raw | Persian | 88 | 100 | 100 | 60 | 3,977 ms | 0 | 26 ms | 533,069 B |
| Gzip | English | 99 | 100 | 100 | 60 | 2,029 ms | 0 | 28 ms | 191,462 B |
| Gzip | Persian | 99 | 100 | 100 | 60 | 2,026 ms | 0 | 25 ms | 189,461 B |

The hero intro paragraph was the LCP element in all 12 final runs. Lighthouse estimates 150 ms in render-blocking CSS. Next's experimental CSS inlining removed the blocking request but produced compressed LCP medians of 2,031 ms and 2,030 ms for English and Persian. The raw Persian median rose to 4,130 ms from the earlier 3,978 ms. The experiment was reverted, keeping the shared stylesheet cacheable. The final implementation prioritizes each locale’s existing font preload and shows the enhanced theme control from first paint to stabilize its space. The final compressed medians are effectively in line with the fresh baseline of 2,030 ms and 2,026 ms. The changes yielded no material LCP gain.

Compressed delivery passes the 95 Performance and 300 KiB transfer targets. Both delivery modes pass CLS. The 1.5 s LCP target remains open for both locales. The SEO score reflects the preview’s deliberate noindex. The reports measure local delivery, with real Pages delivery and a representative article still pending. Raw evidence is under `.local/lighthouse-run-4dLWpa` (fresh baseline), `.local/lighthouse-run-rXBf2P` (CSS experiment) and `.local/lighthouse-run-f9oPQU` (final build). [Next.js CSS inlining documentation](https://nextjs.org/docs/app/api-reference/config/next-config-js/inlineCss)

**M1 acceptance:** The roadmap’s design and bilingual foundation gate passes. M1 is ready for M2 once explicitly authorized. Biography, public email and approved profile content are deferred to M2. Mobile LCP remains a release performance item in the [technical debt register](TECHNICAL_DEBT.md).

## Design and implementation

- The shared header, navigation, footer, section links and placeholders render at build time. Each locale has its own root layout and seven pre-rendered sections, with actual en/ltr or fa/rtl on the HTML element. English and Persian copy are separate. The supplied English name is isolated bidirectionally on Persian pages pending confirmation of its Persian spelling. No personal biographical or contact records were added.
- Tailwind CSS and the PostCSS integration are pinned at 4.3.5. The editorial layout uses warm neutral surfaces, a single green accent, logical spacing, visible focus rings and a quiet grid illustration on larger screens. The homepage directory uses one, two or three columns at mobile, tablet and desktop. Focus visibility, keyboard skip behavior and reduced motion are built into the shared styles.
- The root URL checks saved manual language, supported browser preferences, then English. Direct locale links remain on their selected locale and the language switch links to the corresponding section. With JavaScript disabled, the gateway exposes both native links and the site remains navigable. The native theme selector supports System, Light and Dark. System follows CSS media preferences and works without script; storage-denied users can still choose a theme for the current page.
- Each locale preloads its own variable WOFF2. Inter Latin (46,628 B) and Vazirmatn Arabic (44,380 B) are unmodified subsets from the respective Fontsource 6.0.0 packages. The font files and original SIL OFL 1.1 notices are kept alongside the public assets. Font loading requires no external requests. The favicon, localized titles and descriptions are base-aware where applicable. The proof retains noindex pending release approval and has no guessed canonical origin. [Inter license](../apps/web/public/inter-OFL.txt) · [Vazirmatn license](../apps/web/public/vazirmatn-OFL.txt)
- Theme and language behavior use short native scripts with no custom React client components. The app remains a Next.js App Router static export, including under a Pages project prefix. The local Decap application, config and editor workflow were preserved. [Next.js static export](https://nextjs.org/docs/app/guides/static-exports) · [Tailwind PostCSS](https://tailwindcss.com/docs/installation/using-postcss)

## Earlier M1 verification

| Check | Observed result |
|---|---|
| Frozen offline install | Exit 0, all three workspace projects. |
| Type checking, lint and fixture validation | Exit 0 for pnpm check, pnpm lint (28 files), and pnpm validate:content. |
| Unit tests | Exit 0, 2 passed, 0 failed. |
| Production build and export scan | Exit 0 at / and /repo/. The gateway, both locale homes and all 14 placeholder section pages were statically generated. Both artifacts passed the file allowlist and CMS, draft and media marker scan. The final build restored the default base. |
| M0 browser regression suite | Exit 0 at both bases. No-JS gateway links and direct locale HTML passed. Admin, editor config, unused media and unknown paths returned 404. Decap saved to the disposable fixture, preserved index/refs and used loopback only. Wrong origin returned 403 and parent-directory read returned 422. |
| M1 browser suite | Exit 0 at both bases. Verified locale detection, explicit routes, persisted language and theme, System behavior, denied and corrupt storage, keyboard skip and focus, no-JS navigation, reduced motion, self-hosted fonts, localized metadata, active navigation and absence of viewport overflow in the tested matrix and at 320 px. |
| axe-core 4.14.1 | At each base, each of the four home locale/theme combinations had 23 passing rules and zero violations. Each of the two project placeholder checks had 22 passing rules and zero violations. |
| Visual review | Captured all 12 full-page Edge screenshots and spot-checked desktop, tablet and mobile in both directions and themes. Screenshot colors follow the emulated OS preference with the selector set to System. |

The first browser iteration exposed missing font preload markup in the exported Next.js font setup. The second surfaced a label-content mismatch on the wordmark. The final build uses explicit static WOFF2 preloads and lets the visible name label the link. Both suites above passed after those fixes.

## Earlier M1 performance baseline

Lighthouse 13.0.1 ran in headless Edge 159 with the default mobile simulated preset (150 ms RTT, 1,638.4 kbps, 4× CPU slowdown). All 12 production preview runs exited successfully. Each row is the median of three cold navigations per locale and delivery mode.

| Preview | Locale | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Total byte weight |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Raw | English | 88 | 100 | 100 | 60 | 3,978 ms | 0 | 27 ms | 534,197 B |
| Raw | Persian | 88 | 100 | 100 | 60 | 3,978 ms | 0 | 27 ms | 532,897 B |
| Gzip | English | 99 | 100 | 100 | 60 | 2,029 ms | 0 | 27 ms | 191,433 B |
| Gzip | Persian | 99 | 100 | 100 | 60 | 2,035 ms | 0 | 34 ms | 189,431 B |

The local gzip preview met the 95 Performance and 300 KiB transfer goals. Both preview modes met the CLS target. Both missed the 1.5 s LCP goal. The raw M0 comparison was 91 Performance and about 3.53 s LCP on minimal pages. M1 added local fonts, design styles and homepage HTML. The deliberate noindex accounts for the remaining failed SEO audit. The favicon and meta descriptions cleared the M0 warning in the tested pages. These are local lab results.

Separate cold Edge Resource Timing measurements include browser-accounted response overhead.

| Locale | Raw JS transfer | Gzip JS transfer | Raw page transfer | Gzip page transfer |
|---|---:|---:|---:|---:|
| English | 454,736 B | 135,681 B | 535,274 B | 192,185 B |
| Persian | 454,736 B | 135,681 B | 533,974 B | 190,183 B |

The two dominant chunks had the same content-hashed filenames and body sizes as M0. `572-3156683ba52dc930.js` (245,041 B raw, 68,249 B gzip body) contains Next App Router/Flight bootstrap code, based on the embedded router messages and hydration entry calls. `c75b8e47-3ccbe4b769317d31.js` (204,652 B raw, 64,301 B gzip body) contains React/React DOM runtime, based on its runtime symbols. They represent about 98% of compressed JS transfer. Lighthouse estimated about 62 KB of initially unused compressed code across the two chunks on the English run. This is coverage for the audited navigation. Those modules still serve framework functions. There are no custom client-component bundles or route-link prefetch in the measured initial navigations. Retain the supported framework output and review runtime budget and LCP with real publication content and delivery settings.

The build-time HTML script inventory, including legacy nomodule references, was 566,130 B raw / 174,108 B estimated gzip at root and 566,224 B / 174,149 B at /repo/. Runtime initial JS was 453,536 B decoded at root and 453,630 B at the prefix. The compression change is local to the preview. Actual GitHub Pages headers, compression, and latency have yet to be measured.

Raw JSON and transfer evidence is under `.local/m1`. To repeat the Lighthouse audits, build for the root, install Lighthouse 13.0.1 into the ignored `.local/lighthouse-tool` directory, and run `node scripts/lighthouse.mjs` from the workspace. The runner starts its own loopback previews and headless Edge instances. It runs three audits per locale and compression mode by default. Pass `1` for one audit per locale and mode. Each invocation writes to a new `.local/lighthouse-run-*` directory. Run `node tests/cleanup.mjs` after a build to exercise browser and preview cleanup on success, assertion failure, timeout, and preview port conflict.

## Screenshots

The twelve full-page Edge captures live under `.local/m1/screenshots`. The viewport dimensions were 375×812, 768×1024 and 1440×1000.

| Locale and theme | Mobile | Tablet | Desktop |
|---|---|---|---|
| English Light | [Mobile](../.local/m1/screenshots/en-light-mobile.png) | [Tablet](../.local/m1/screenshots/en-light-tablet.png) | [Desktop](../.local/m1/screenshots/en-light-desktop.png) |
| English Dark | [Mobile](../.local/m1/screenshots/en-dark-mobile.png) | [Tablet](../.local/m1/screenshots/en-dark-tablet.png) | [Desktop](../.local/m1/screenshots/en-dark-desktop.png) |
| Persian Light | [Mobile](../.local/m1/screenshots/fa-light-mobile.png) | [Tablet](../.local/m1/screenshots/fa-light-tablet.png) | [Desktop](../.local/m1/screenshots/fa-light-desktop.png) |
| Persian Dark | [Mobile](../.local/m1/screenshots/fa-dark-mobile.png) | [Tablet](../.local/m1/screenshots/fa-dark-tablet.png) | [Desktop](../.local/m1/screenshots/fa-dark-desktop.png) |

## Security and remaining work

- The final registry audit found zero known production advisories (71 entries, exit 0) and one high-severity development advisory (661 entries, exit 1). Verified current Decap registry metadata still pins the affected dependency through remark-parse. The [technical debt register](TECHNICAL_DEBT.md) records the advisory, upstream remediation options, proxy gaps, CSP limitations and peer warnings. No override was applied.
- Release SEO and real Pages compression remain pending. Cross-browser and assistive technology coverage is beyond the Edge and axe checks performed here. Later milestones must supply approved editorial content, validate media and publishing behavior, and cover real longer content before release.

## Changed files

- Workspace configuration and docs: `package.json`, `pnpm-lock.yaml`, `biome.json`, `README.md`, `docs/M1_RESULTS.md`, `docs/TECHNICAL_DEBT.md`.
- Web app: `apps/web/package.json`, `apps/web/postcss.config.mjs`, `apps/web/public/{icon.svg,inter-latin.woff2,inter-OFL.txt,vazirmatn-arabic.woff2,vazirmatn-OFL.txt}`, `apps/web/src/app/{copy.ts,preferences.ts,site.tsx,globals.css}`, both gateway files, and each locale's layout, homepage and section page.
- Verification: `scripts/export.mjs`, `scripts/preview.mjs`, `tests/pages.mjs`, `tests/design.mjs`.
- Final verification also updated the mixed-text reflow styles, font preload priority, early theme control layout, and the design regression suite.
