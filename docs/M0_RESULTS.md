# Final M0 technical review · 2026-12-26

**CONDITIONAL PASS.** The local compatibility gate is met for both static base paths and for the Decap fixture save. M1 is ready for owner approval as a design milestone. Open items are the Decap Markdown advisory, runtime symlink/junction coverage, and the performance and SEO gaps below. Production release remains gated. The owner separately confirmed that the site and local editor work and that a saved edit survives a CMS refresh.

## Reproducibility and regression tests

| Check | Observed result |
|---|---|
| PowerShell activation | Node v24.24.0 and pnpm 10.34.10. Two consecutive activations resolved local binaries first. The Node pin agrees with both .node-version and the root engines field. |
| Frozen offline install | Exit 0, all three projects up to date. The first invocation selected a different store and pnpm declined to purge modules without a TTY. The successful retry explicitly used the existing store recorded in node_modules/.modules.yaml. |
| Direct manifest, installed packages, and lockfile importer pins | Root Biome 2.6.12 and Playwright Core 1.66.1. Web Next 16.5.3, React and React DOM 19.3.1, TypeScript 5.9.3, Node types 24.19.5, React types 19.3.4. CMS Decap 3.20.0, decap-server 3.12.1, Vite 8.4.6. All 11 matched. |
| pnpm check, lint, validate:content | Exit 0 for strict TypeScript, Biome (20 files), and the M0 seed validator. |
| pnpm test | Exit 0, 2 passed, 0 failed. |
| pnpm build, test:e2e, perf | Exit 0 at root and /repo/ with the production static export. The browser followed both locale links with and without JavaScript. Expected missing URLs returned 404. A final root build restored the default export. |
| CMS save in both browser runs | Actual Decap Publish now changed the disposable draft title to M0-DRAFT-saved and retained draft: true. HEAD, refs, index and remote state were unchanged. The staged fixture provides the test baseline without making a commit. Both CMS services listened on 127.0.0.1 only. The browser recorded zero external editor requests. |

The sandbox initially denied browser loopback access. The successful E2E runs used approved local execution.

## Security and export boundary

- npm registry audit returned zero known advisories for production (71 dependency entries, exit 0). Development (649 entries) and full workspace (747 entries) each exited 1 with one high-severity advisory. The local editor graph resolves decap-cms → decap-cms-app → decap-cms-widget-markdown → remark-parse → trim 0.0.1. The advisory lists 0.0.3 as the first patched release. The editor serves Decap's prebuilt distribution, so a lockfile override alone would not establish that the browser bundle was fixed. Record remediation against an upstream editor build and retest the Markdown widget before expanding editorial use. [GHSA-w5p7-h5w8-2hfq](https://github.com/advisories/GHSA-w5p7-h5w8-2hfq)
- The running proxy rejected a different loopback editor origin with HTTP 403 and rejected the existing parent-directory read probe with HTTP 422. The installed decap-server resolves @decap/cli 0.2.1. Source review found canonical path checks for existing targets and the nearest existing ancestor of a new target. The owner fixture had zero reparse points in a read-only scan. Runtime escape via symlink or junction, write/delete boundary behavior, and concurrent filesystem changes remain unverified. Keep the fixture link-free and treat local programs as trusted because the proxy has no authentication. [Decap local proxy](https://decapcms.org/docs/decap-proxy/) · [Decap proxy advisory](https://github.com/decaporg/decap-cms/security/advisories/GHSA-g884-37w2-8475)
- The editor CSP limits scripts to the editor origin, permits inline styles, allows blob/data via its default policy, permits connections to the editor and loopback proxy, and denies framing. It blocks eval used by Decap's optional browser config validation. The successful browser save covers the current fixture config only. The public preview sends no CSP and the export contains inline Next bootstrap scripts. Next's per-request nonce approach requires dynamic rendering. Any future static CSP needs to account for the generated inline scripts and the delivery options of GitHub Pages. [Next.js CSP](https://nextjs.org/docs/app/guides/content-security-policy) · [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- The initial install log reports Decap-only peer mismatches involving React Redux, React Aria Menubutton, React CodeMirror2, React Waypoint, React Split Pane, React Scroll Sync and Redux Toolkit against React 19.3.1 and, for two packages, React DOM 19.3.1. The editor serves its prebuilt bundle separately from the site's runtime. Login and fixture save passed. Widget and media compatibility beyond that flow remains open.
- Both exports passed the file allowlist and forbidden marker scan. The root artifact contained 43 files (25 JS, 12 TXT, 6 HTML) with zero SHA-256 matches against 97 local editor files. The web package and source scan found zero CMS or fixture references. Browser checks returned 404 for admin, config and the unused media fixture. This verifies exclusion of the current CMS distribution, fixture draft and test media. Future structured content and media integration needs its own exclusion checks.
- git check-ignore matched environment files, npm credentials config, certificate/key patterns, workspace tools, local data, drafts, dependency store, generated media and build/browser reports. Review of eligible filenames found zero credential-like paths. Ignore patterns are path-based and cannot detect secrets or private content placed in otherwise publishable files. The main repository still has zero commits and no remote.

## Actual transfer on local static preview

Edge 159.0.4402.78, fresh browser context per route, 390×844 viewport, uncompressed preview. Resource Timing transferSize includes browser-accounted response overhead. The identical four initial JS responses on all three routes totaled **454,716 bytes transferred**, of which **453,516 bytes** were response bodies. Browser-accounted total page transfer was **466,750 B** for /, **459,782 B** for /en/, and **459,838 B** for /fa/.

| Largest public JS chunks at root base | Transfer bytes | Body bytes |
|---|---:|---:|
| 572-3156683ba52dc930.js | 245,341 | 245,041 |
| c75b8e47-3ccbe4b769317d31.js | 204,952 | 204,652 |

The two chunks account for about 99% of JS transfer. pnpm perf counts every script referenced by HTML, including legacy nomodule JS. That inventory is 566,110 B raw and 174,089 B estimated gzip at root, and 566,204 B raw and 174,130 B estimated gzip at /repo/. The prefix browser test measured 453,610 decoded JS body bytes per locale. Gzip is a file-based estimate. GitHub Pages wire transfer is pending live verification.

## Mobile Lighthouse

Lighthouse 13.0.1, headless Edge, default mobile navigation and simulated throttling (150 ms RTT, 1,638.4 kbps, 4× CPU slowdown). Three cold runs per locale over the default production static preview, all six exited 0. The table shows medians.

| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Total byte weight |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| /en/ | 91 | 100 | 96 | 50 | 3,529 ms | 0 | 27 ms | 464,670 B |
| /fa/ | 91 | 100 | 96 | 50 | 3,531 ms | 0 | 33 ms | 464,726 B |

Performance and LCP missed the 95 and 1.5 s targets. CLS met its target. The uncompressed preview exceeds 300 KiB, so a compressed delivery measurement is still needed against that budget. SEO flagged the proof's deliberate noindex and missing meta description. Best Practices flagged a favicon 404. Accessibility scores reflect the current proof pages and automated coverage. There is no representative blog route yet.

To reproduce, start pnpm preview from a root-base production build. Set CHROME_PATH to the installed Edge executable and invoke the locally installed Lighthouse 13.0.1 CLI with the locale URL, --chrome-flags="--headless", --output=json, and a distinct --output-path under .local for each run. The benchmark tool was installed under .local/lighthouse-tool, separate from the workspace dependencies. [Lighthouse CLI documentation](https://developer.chrome.com/docs/lighthouse/overview/)

Raw local evidence is ignored under .local/ (audit-*.json, m0-network.json, lighthouse-*.json). The code and documentation changes are limited to activate.ps1, .gitignore, README.md, tests/cms.mjs, and this report.
