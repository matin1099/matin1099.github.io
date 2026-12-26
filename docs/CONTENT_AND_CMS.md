# Content model and local editorial workflow

## 1. Data contract
Use UTF-8 Markdown (front matter in YAML) for blog/projects and JSON files for structured entries. Locale directories are canonical; derive locale from path, avoiding duplicated mismatch. Use filename stem as URL slug for articles/projects, immutable ASCII kebab-case; CMS uses explicit stable slug field for new filenames and schema enforces equality with stem. Localized title may be Persian. No automatic slug changes during edit; any migration must preserve old URLs via static link/redirect page where feasible. JSON structured entries have stable id and locale from path. All collections use the same parsing and validation in CI and public build.
 
| Collection | Required | Optional |
|---|---|---|
| Blog Markdown | slug, title, description, publishedAt ISO date, draft boolean, tags array, body | translationKey, updatedAt, cover, coverAlt, featured |
| Projects Markdown | slug, title, summary, draft, technologies, body | translationKey, period, role, featured, cover/alt, evidence/links |
| Experience JSON | id, organization, role, startDate, draft | endDate, summary, responsibilities |
| Education JSON | id, institution, qualification, draft | dates, details |
| Research JSON | id, title, status, draft | authors, date, venue, DOI/URL, summary |
| Profile (one JSON per locale) | displayName, role, bio | skills, portrait/alt, approved links |
| Settings JSON | publicEmail once confirmed, verified links as available | cvEn/cvFa paths, other nonsecret public settings |
 
Dates: ISO YYYY-MM-DD for calendar dates; timezone-aware timestamp if used. Normalize YAML date parsing and validate. A blog is visible only if draft false and publishedAt <= build date; future date does not cause an automatic deployment. Trigger approved manual build after date or publish on date; no scheduled CI required. Use one published-content accessor for params, metadata, lists, details, sitemaps, feeds, translation and asset manifests. Missing/invalid schema fails production. TranslationKey optional, same across real counterparts; unique at most one per locale per type/key. Link types allow https/http where appropriate and controlled mailto; reject unsafe protocols and path traversal. Markdown body must not execute raw HTML, JS or arbitrary MDX. Preview and public renderer use safe settings.

Example:
```yaml
---
slug: custom-pytorch-datasets
title: "Custom PyTorch Datasets"
description: "A practical guide to dataset implementations."
publishedAt: "2026-12-26"
draft: true
tags:
  - pytorch
translationKey: pytorch-datasets
---
## Introduction
Write the article here.
```
Fixture is illustrative only. Do not deploy it as a real authored article.

## 2. Decap local setup
Install pinned decap-cms-app (or officially documented equivalent package) and decap-server (version supporting default loopback restriction, >=3.11.6), from lockfile. Local editor UI served by minimal Vite shell at http://127.0.0.1:5173/; no public site import. Decap config served as config.yml alongside entry. Initialize once using documented API for installed Decap version. Proxy starts from repository root at http://127.0.0.1:8081/api/v1. Set BIND_HOST=127.0.0.1, ORIGIN=http://127.0.0.1:5173, PORT=8081, MODE=fs, GIT_REPO_DIRECTORY to resolved repo root. Use cross-platform script/environment setter; no global install, no unpinned npx in routine use. Vite bind loopback and strict port; on conflict fail with friendly guidance. Stop both processes cleanly. Do not expose any UI/proxy on network; proxy has no auth. Test origin rejection, path boundary and no remote backend fallback. Do not publish editor files or config.

Minimal Decap configuration example, for discussion, not a ready full config:
```yaml
backend:
  name: git-gateway
local_backend:
  url: http://127.0.0.1:8081/api/v1
publish_mode: simple
media_folder: media
public_folder: /media
collections:
  - name: blog_en
    label: English Blog
    folder: content/blog/en
    create: true
    extension: md
    format: frontmatter
    slug: "{{fields.slug}}"
    identifier_field: slug
    fields:
      - {label: Slug, name: slug, widget: string}
      - {label: Title, name: title, widget: string}
      - {label: Description, name: description, widget: text}
      - {label: Date (YYYY-MM-DD), name: publishedAt, widget: string}
      - {label: Draft, name: draft, widget: boolean, default: true}
      - {label: Tags, name: tags, widget: list, default: []}
      - {label: Translation key, name: translationKey, widget: string, required: false}
      - {label: Updated date, name: updatedAt, widget: string, required: false}
      - {label: Cover, name: cover, widget: image, required: false}
      - {label: Cover alt, name: coverAlt, widget: string, required: false}
      - {label: Featured, name: featured, widget: boolean, default: false, required: false}
      - {label: Body, name: body, widget: markdown}
```
Use same fields for fa collection with localized label/preview, and extend verified config for each project/structured collection and profile/settings fixed file collection. Seed profile/settings JSON in development with clearly marked fixtures; before prod supply real data. Use JSON widget settings and filename/id rules consistent with schema. Validate actual Decap file output against schema. Disable editorial_workflow because local fs mode does not support it; draft boolean is content-level state. Never switch MODE=git silently: documented git mode may commit unrelated changes. Local login if any is development UI only; no remote OAuth.

## 3. Media
Source files in repository-root media/. Decap fields store logical /media/<file> paths. Preview locally via Decap asset handling and if needed a read-only local Vite route restricted to media/; verify persisted image preview and no traversal or symlink escape. Do not place source media directly under Next public/ (all such files could be exported). Build asset manifest from published content, validated safe Markdown image refs, settings/CV and approved common assets; copy only referenced and approved files into apps/web/public/media/ (generated, ignored). Clean stale generated media before each build. Optimize images to static WebP/AVIF derivatives, responsive variants, dimensions, alt text; preserve approved source only in Git. Validate allowed types/size and no active SVG/HTML by default. PDFs only owner-approved; verify file exists, locale, size and absence of sensitive content. Use collision-safe media names. Do not delete asset still referenced. For project prefix render logical /media/ via base-aware helper. Draft media may remain local, never stage private images. Inspect artifact for unused/draft assets and secrets. Local proxy is not production security sanitization.

## 4. Publish workflow — important distinction
1. Sync checkout with remote using Git, resolve conflicts, choose a clean branch or controlled content branch. Do not discard unrelated changes.
2. Start pnpm cms (local editor + proxy). For actual site preview separately start pnpm dev and use local draft preview only if deliberately implemented, never enable Next Draft Mode in static export.
3. Create/edit content, save. Decap fs writes local files; no automatic commit/push/deploy. Set draft false only for release-ready entry; private drafts/assets should remain untracked/local and never be pushed.
4. Inspect git status and git diff (also inspect newly created/untracked content), review fields, media and permissions. Run pnpm validate:content and pnpm build. Any publish helper must default to read-only review.
5. Explicitly stage the approved specific paths, e.g.:
```bash
git status --short
git diff
git add -- content/blog/en/approved-post.md
# Add only its approved required image paths, if any.
git diff --cached --stat
git diff --cached
git commit -m "Publish: approved-post"
git push
```
Never use git add -A or force push. If main protected use normal content branch/PR and merge after checks. Do not stage other changes or deleted unapproved media.
6. Actions builds and deploys main. Check run status and live URL; local Save is not successful publication. Build failure preserves previous published version; fix or revert. Owner can shut down editor/computer after remote deployment. Roll back approved release via Git revert and deploy.
7. For translation, make counterpart with shared translationKey; independently set dates/draft.
8. Delete via CMS then review exact diff and references; publish through same process.

Manual GitHub editor/github.dev is optional fallback for remote Markdown edits; no public custom /admin. Never put sensitive content on public Git even in draft branches or previous commits.
