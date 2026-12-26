import type { Metadata } from "next";
import type { ReactNode } from "react";
import { copy, href, type Locale, type Section, sections } from "./copy";
import { preferences } from "./preferences";

export function siteMetadata(locale: Locale): Metadata {
	const text = copy[locale];
	return {
		title: { default: text.site, template: `%s · ${text.site}` },
		description: text.intro,
		robots: { index: false, follow: false },
		icons: { icon: `${process.env.SITE_BASE_PATH ?? ""}/icon.svg` },
	};
}

export function Document({
	locale,
	children,
	gatewayScript,
}: {
	locale: Locale;
	children: ReactNode;
	gatewayScript?: string;
}) {
	const file = locale === "fa" ? "vazirmatn-arabic" : "inter-latin";
	const font = `${process.env.SITE_BASE_PATH ?? ""}/${file}.woff2`;
	const fontCss = `@font-face{font-family:Portfolio;src:url("${font}") format("woff2");font-style:normal;font-weight:100 900;font-display:swap}`;
	return (
		<html
			lang={locale}
			dir={locale === "fa" ? "rtl" : "ltr"}
			suppressHydrationWarning
		>
			<head>
				{!gatewayScript && (
					<>
						<link
							rel="preload"
							href={font}
							as="font"
							type="font/woff2"
							fetchPriority="high"
							crossOrigin="anonymous"
						/>
						<style>{fontCss}</style>
					</>
				)}
				<script>{gatewayScript ?? preferences}</script>
			</head>
			<body>{children}</body>
		</html>
	);
}

function Name() {
	return (
		<bdi lang="en" dir="ltr">
			Matin Nosraty
		</bdi>
	);
}

function Arrow() {
	return (
		<span className="arrow" aria-hidden="true">
			→
		</span>
	);
}

function SiteHeader({
	locale,
	section,
}: {
	locale: Locale;
	section?: Section;
}) {
	const text = copy[locale];
	const other = locale === "en" ? "fa" : "en";
	return (
		<header className="site-header">
			<div className="shell header-main">
				<a className="wordmark" href={href(locale)}>
					<span className="brand-mark" aria-hidden="true">
						MN
					</span>
					<Name />
				</a>
				<div className="flex flex-wrap items-center justify-end gap-2">
					<a
						className="control"
						href={href(other, section)}
						lang={other}
						dir={other === "fa" ? "rtl" : "ltr"}
						data-set-locale={other}
						title={text.language}
					>
						{other === "fa" ? "فارسی" : "English"}
					</a>
					<select
						className="control theme-control"
						aria-label={text.theme}
						data-theme-control
						defaultValue="system"
					>
						{(["system", "light", "dark"] as const).map((theme, index) => (
							<option key={theme} value={theme}>
								{text.themes[index]}
							</option>
						))}
					</select>
				</div>
			</div>
			<nav className="shell navigation" aria-label={text.nav}>
				<a href={href(locale)} aria-current={section ? undefined : "page"}>
					{text.home}
				</a>
				{sections.map((item) => (
					<a
						key={item}
						href={href(locale, item)}
						aria-current={item === section ? "page" : undefined}
					>
						{text.labels[item]}
					</a>
				))}
			</nav>
		</header>
	);
}

function SiteFooter({ locale }: { locale: Locale }) {
	return (
		<footer className="site-footer">
			<div className="shell footer-row">
				<a className="font-semibold" href={href(locale)}>
					<Name />
				</a>
				<span>{copy[locale].footer}</span>
			</div>
		</footer>
	);
}

export function Frame({
	locale,
	section,
	children,
}: {
	locale: Locale;
	section?: Section;
	children: ReactNode;
}) {
	return (
		<div className="site-frame">
			<a className="skip-link" href="#main-content">
				{copy[locale].skip}
			</a>
			<SiteHeader locale={locale} section={section} />
			<main id="main-content" tabIndex={-1} className="shell page-main">
				{children}
			</main>
			<SiteFooter locale={locale} />
		</div>
	);
}

function SectionLink({
	locale,
	section,
}: {
	locale: Locale;
	section: Section;
}) {
	const text = copy[locale];
	return (
		<a className="section-link" href={href(locale, section)}>
			<div>
				<h3>{text.labels[section]}</h3>
				<p>{text.descriptions[section]}</p>
			</div>
			<Arrow />
		</a>
	);
}

export function Home({ locale }: { locale: Locale }) {
	const text = copy[locale];
	return (
		<Frame locale={locale}>
			<section className="hero" aria-labelledby="hero-title">
				<div className="hero-content">
					<p className="role">{text.role}</p>
					<h1 id="hero-title">
						<Name />
					</h1>
					<p className="intro">{text.intro}</p>
					<div className="flex flex-wrap gap-3">
						<a
							className="button button-primary"
							href={href(locale, "projects")}
						>
							{text.labels.projects} <Arrow />
						</a>
						<a className="button" href={href(locale, "research")}>
							{text.labels.research}
						</a>
					</div>
				</div>
				<div className="hero-art" aria-hidden="true">
					<svg
						viewBox="0 0 400 340"
						fill="none"
						width="400"
						height="340"
						aria-hidden="true"
					>
						<path
							className="art-grid"
							d="M40 70H360M40 120H360M40 170H360M40 220H360M40 270H360M75 40V300M125 40V300M175 40V300M225 40V300M275 40V300M325 40V300"
						/>
						<g className="art-edges">
							<path d="M75 220 125 120 175 170 225 70 275 120 325 70M75 220 175 170 225 220 275 120 325 170M125 120 225 70M175 170 275 170 325 70M225 220 275 270 325 170M225 220 325 170M125 270 175 170 275 270" />
						</g>
						<g className="art-nodes">
							<circle cx="75" cy="220" r="5" />
							<circle cx="125" cy="120" r="5" />
							<circle cx="125" cy="270" r="4" />
							<circle cx="175" cy="170" r="7" />
							<circle cx="225" cy="70" r="5" />
							<circle cx="225" cy="220" r="5" />
							<circle cx="275" cy="120" r="7" />
							<circle cx="275" cy="170" r="4" />
							<circle cx="275" cy="270" r="5" />
							<circle cx="325" cy="70" r="5" />
							<circle cx="325" cy="170" r="5" />
						</g>
					</svg>
				</div>
			</section>
			<section className="directory" aria-labelledby="directory-title">
				<h2 id="directory-title">{text.explore}</h2>
				<div className="directory-grid">
					{sections.map((section) => (
						<SectionLink key={section} locale={locale} section={section} />
					))}
				</div>
			</section>
		</Frame>
	);
}

export function SectionPage({
	locale,
	section,
}: {
	locale: Locale;
	section: Section;
}) {
	const text = copy[locale];
	return (
		<Frame locale={locale} section={section}>
			<div className="section-heading">
				<h1>{text.labels[section]}</h1>
				<p className="intro">{text.descriptions[section]}</p>
			</div>
			<p className="empty-state">{text.empty[section]}</p>
		</Frame>
	);
}
