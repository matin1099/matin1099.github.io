# Product requirements
Version 3.0 | 2026-12-26

## Purpose
A professional personal site for an AI/ML engineer, with portfolio, CV, research and technical blog. Business-card visitors should recognize the owner's expertise and reach email/work/CV quickly. Audience: recruiters, engineering colleagues, researchers and business contacts. Maintain without editing site code on routine publication.

## Scope and acceptance
| ID | Priority | Requirement |
|---|---|---|
| FR-01 | P0 | Both /en/ and /fa/ home + core routes statically generated, correct html lang/dir; localized nav and accessibility labels. |
| FR-02 | P0 | Root gateway chooses saved explicit locale first, then browser language (fa or en), then en. No JS: actual usable links. No auto redirect on explicit locale routes. |
| FR-03 | P0 | Home: verified name, role, short bio, selected work, CV and email actions, recent article list. No unsupported claims. |
| FR-04 | P0 | About, Experience, Projects list/details, Research, Blog list/details, CV, Contact in both locales. Empty states or links only if useful and truthful. |
| FR-05 | P0 | Projects show approved role, challenge, implementation, technologies, results only if verifiable, links/media optional. |
| FR-06 | P0 | CV rendered from structured approved data, print-friendly, optional verified locale PDF links. No fabricated PDF. |
| FR-07 | P0 | Independent-language posts, titles/slugs, published/draft/future handling, tags, date, reading time, optional counterpart. |
| FR-08 | P0 | Blog supports safe Markdown, fenced code, syntax highlighting, accessible TOC, math, images, optional copy-code action. No arbitrary executable MDX. |
| FR-09 | P0 | Local Decap supports add/edit/delete/proper save for blog/project/research/experience/education/profile/settings and local assets, with explicit Git publication. Prefer built-in widgets, no custom CMS. |
| FR-10 | P0 | Theme selectors System/Light/Dark; system default; persisted override; stable layout and no wrong-theme flash. |
| FR-11 | P0 | Public email and mailto action in both locales when supplied; copy optional. No contact form in V1. |
| FR-12 | P0 | Localized title/description, canonical, actual reciprocal hreflang, crawlable root, sitemap, robots, social preview, static 404. |
| FR-13 | P1 | Locale-specific RSS and tags, Pagefind or equivalent static search; lazy load on interaction; verify Persian tokenization and report limitations. |
| FR-14 | P1 | Optional build-time safe diagrams and article-related navigation where helpful; no global Mermaid runtime. |
| FR-15 | P2 | Contact form only after selecting approved external service supporting static websites, spam protection and privacy; preserve direct email. |
| FR-16 | P2 | Optional analytics after explicit owner approval; none in V1. |

## Quality requirements
- Q1: static HTML publication, no runtime server, no dynamic API needed by website visitors. GitHub Pages Free public repository assumption; no paid hosting or externally hosted CMS.
- Q2: mobile-first from 320px, tested 375/768/1024/1440, no global horizontal scrolling.
- Q3: WCAG 2.2 AA target; keyboard navigation, skip link, focus and contrast, semantic landmarks, reduced motion, accessible code and images.
- Q4: loopback-only local admin and proxy, no browser secrets, no published admin bundles, no unintended disclosure in Git history/output.
- Q5: reproducible lockfile and build; CI validation before deployment; failed build does not replace last live site; rollback via Git.
- Q6: responsive local fonts and optimized assets; measured performance targets in TESTING.md.
- Q7: no false credentials or nonpublic company information. Domain and email configurable; production release fails when required owner data is missing.

## Out of scope
Backend/database, server-side sessions, SSR/ISR, web-accessible CMS, custom CMS development, OAuth proxy, commerce, public authentication, comments, newsletter, email submission V1, tracking, paid service, multi-user workflow, machine translation.
