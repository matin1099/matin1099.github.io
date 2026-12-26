# Design System — modern editorial minimalism

## Brand and experience
Personal AI engineering identity, professional and understated; homepage is first contact after a business-card QR scan. Text-forward premium design with strong hierarchy, quiet borders, careful typography and selective verified project imagery. Avoid fake status labels, stock portraits, decorative metrics, oversized hero, gradients, excessive animation and noisy technology badges. No invented details. Optional portrait only owner-supplied. User approved professional style and both theme modes; specific palette/fonts are proposed below, not immutable.

## Tokens
| Semantic token | Light | Dark |
|---|---|---|
| Background | #F7F7F5 | #111315 |
| Surface | #FFFFFF | #1B1E21 |
| Primary text | #171717 | #F4F4F5 |
| Secondary text | #525252 | #A1A1AA |
| Accent/links | #246B58 | #79C9AE |
| Border | #D8DAD8 | #35393D |
Use CSS custom properties plus Tailwind tokens with tested contrast (WCAG AA) and a distinct accessible focus color. Do not convey meaning only by color. Use semantic theme values, not per-component hex literals.

Typography: Inter Latin and Vazirmatn Persian, licensed local WOFF2 with necessary subsets; use system mono for code, avoid needless font weights and external calls; choose matching fallbacks, minimize layout shift. Body 16–18px, article 17–19px, line height 1.6–1.85 (fa adjusted), H1 fluid 32–56px, avoid forced line breaks. Reading column ~65–75 Latin characters, 680–760px depending language. Site max-width ~1100px; 16–20px mobile gutters, 32px desktop. 4/8 spacing grid, modest 6–12px radii, restrained shadows. CSS logical padding/margin/inset, text-align start/end, bidi isolation. Code, math, URLs and email LTR while surrounding prose fa RTL.

## Layout and actions
- Header: identity/home, Projects, Blog, CV, Experience, Contact and discoverable locale/theme selectors; compact mobile menu; About/Research accessible through navigation or footer.
- Home: confirmed name and concise role, short positioning statement; prominent work/CV/email action; selected projects, recent posts, useful approved research/experience. No overlong hero.
- Projects: title, problem, contribution, architecture/method, evidence and limitations; approved thumbnails only where helpful. List easy to scan.
- Blog: title, intro, tags/date, reading time; narrow article column, in-page TOC where useful; code/tables scroll internally, copy button label, math safe; locale counterpart only if available.
- CV: online and print CSS; download exact approved PDF for locale when supplied. No fake assets.
- Contact: direct email, accessible copy feedback, optional verified links. No form V1.
- Footer: minimal identity, verified links and contact. Include legal/privacy info only when actually needed.
- Local CMS: existing Decap UI, clear locale collection labels and draft state; optional locale-aware preview; avoid unnecessary custom widgets.

## Interactions
Keyboard-operable nav, visible focus, skip link, landmarks/heading order, menu Escape behavior, label icons, meaningful alt or decorative empty alt. Touch target ideally >=44x44 CSS px and meet WCAG 2.2 applicable minimum; motion off under prefers-reduced-motion. Theme system/light/dark with small early script or CSS approach, localStorage try/catch, avoid flash; no JS uses system default. Locale gateway reliable under blocked JS/storage. Mobile widths 320/375/768/1024/1440 and 200% zoom; no overflow outside scrollable code/table. Long Persian titles plus bidirectional text tested. Design owner review on four locale/theme pairs at mobile and desktop before content feature expansion.
