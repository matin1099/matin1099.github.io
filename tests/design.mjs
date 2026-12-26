import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
	closeHttpServer,
	startPreview,
	withBrowser,
} from "../scripts/test-lifecycle.mjs";
import { base } from "../scripts/base.mjs";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const url = `http://127.0.0.1:4173${base()}/`;
const locales = { en: "ltr", fa: "rtl" };
const routes = [
	"about",
	"experience",
	"projects",
	"research",
	"blog",
	"cv",
	"contact",
];
const sizes = [
	{ name: "mobile", width: 375, height: 812, columns: 1 },
	{ name: "tablet", width: 768, height: 1024, columns: 2 },
	{ name: "desktop-1024", width: 1024, height: 900, columns: 3 },
	{ name: "desktop", width: 1440, height: 1000, columns: 3 },
];

async function assertLocale(page, locale) {
	const html = page.locator("html");
	assert.equal(await html.getAttribute("lang"), locale);
	assert.equal(await html.getAttribute("dir"), locales[locale]);
}

async function assertNoOverflow(page) {
	assert.ok(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= window.innerWidth,
		),
	);
}

async function accessibility(page, label) {
	await page.addScriptTag({ path: axePath });
	const result = await page.evaluate(async () => {
		const { violations, passes } = await window.axe.run({
			runOnly: {
				type: "tag",
				values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
			},
		});
		return {
			violations: violations.map(({ id, nodes }) => ({
				id,
				targets: nodes.map(({ target }) => target),
			})),
			passes: passes.length,
		};
	});
	assert.deepEqual(result.violations, [], label);
	assert.ok(result.passes > 0, label);
	console.log(label, "axe passes", result.passes);
}

const server = await startPreview();
try {
	await withBrowser(async (browser) => {
		for (const [browserLocale, expected] of [
			["fa-IR", "fa"],
			["en-US", "en"],
			["fr-FR", "en"],
		]) {
			const page = await browser.newPage({ locale: browserLocale });
			await page.goto(url);
			await page.waitForURL(`${url}${expected}/`);
			await assertLocale(page, expected);
			await page.context().close();
		}
		const page = await browser.newPage({
			locale: "fa-IR",
			colorScheme: "dark",
			reducedMotion: "reduce",
		});
		await page.goto(`${url}en/projects/`);
		await assertLocale(page, "en");
		await page.keyboard.press("Tab");
		assert.equal(
			await page.evaluate(() => document.activeElement?.getAttribute("href")),
			"#main-content",
		);
		assert.notEqual(
			await page
				.locator(".skip-link")
				.evaluate((element) => getComputedStyle(element).outlineStyle),
			"none",
		);
		await page.keyboard.press("Enter");
		assert.equal(
			await page.evaluate(() => document.activeElement?.id),
			"main-content",
		);
		assert.ok(
			await page.evaluate(
				() =>
					Number.parseFloat(
						getComputedStyle(document.body).animationDuration,
					) <= 0.00001,
			),
		);
		const theme = page.locator("[data-theme-control]");
		await theme.waitFor({ state: "visible" });
		assert.equal(await theme.inputValue(), "system");
		assert.equal(
			await page
				.locator("html")
				.evaluate((node) => getComputedStyle(node).colorScheme),
			"dark",
		);
		await theme.selectOption("light");
		await page.reload();
		assert.equal(await theme.inputValue(), "light");
		assert.equal(
			await page.locator("html").getAttribute("data-theme"),
			"light",
		);
		await theme.selectOption("dark");
		await page.locator("[data-set-locale]").click();
		await page.waitForURL(`${url}fa/projects/`);
		await assertLocale(page, "fa");
		assert.equal(await theme.inputValue(), "dark");
		await page.locator("[data-set-locale]").click();
		await page.waitForURL(`${url}en/projects/`);
		await page.goto(url);
		await page.waitForURL(`${url}en/`);
		await assertLocale(page, "en");
		await theme.selectOption("system");
		assert.equal(await page.locator("html").getAttribute("data-theme"), null);
		await page.emulateMedia({ colorScheme: "light" });
		assert.equal(
			await page
				.locator("html")
				.evaluate((node) => getComputedStyle(node).colorScheme),
			"light",
		);
		await page.evaluate(() => {
			localStorage.setItem("portfolio-locale", "invalid");
			localStorage.setItem("portfolio-theme", "invalid");
		});
		await page.goto(url);
		await page.waitForURL(`${url}fa/`);
		assert.equal(await theme.inputValue(), "system");
		await page.context().close();

		const limited = await browser.newPage({
			locale: "fa-IR",
			colorScheme: "dark",
		});
		await limited.addInitScript(() => {
			Object.defineProperty(window, "localStorage", {
				get() {
					throw new Error("Storage disabled");
				},
			});
		});
		await limited.goto(url);
		await limited.waitForURL(`${url}fa/`);
		await limited.locator("[data-theme-control]").selectOption("light");
		assert.equal(
			await limited.locator("html").getAttribute("data-theme"),
			"light",
		);
		await limited.context().close();

		const fallback = await browser.newPage({
			javaScriptEnabled: false,
			colorScheme: "dark",
			viewport: { width: 320, height: 740 },
		});
		await fallback.goto(url);
		assert.equal(
			await fallback.getByRole("link", { name: "English" }).count(),
			1,
		);
		await fallback.getByRole("link", { name: "فارسی" }).click();
		await assertLocale(fallback, "fa");
		assert.ok(!(await fallback.locator("[data-theme-control]").isVisible()));
		assert.equal(
			await fallback
				.locator("html")
				.evaluate((node) => getComputedStyle(node).colorScheme),
			"dark",
		);
		await assertNoOverflow(fallback);
		await fallback.locator('nav a[href$="/projects/"]').click();
		await assertLocale(fallback, "fa");
		assert.equal(await fallback.locator("nav [aria-current=page]").count(), 1);
		await fallback.context().close();

		for (const locale of Object.keys(locales)) {
			for (const color of ["light", "dark"]) {
				for (const { name, width, height, columns } of sizes) {
					const view = await browser.newPage({
						colorScheme: color,
						viewport: { width, height },
						deviceScaleFactor: 1,
					});
					const response = await view.goto(`${url}${locale}/`);
					assert.equal(response.status(), 200);
					await assertLocale(view, locale);
					await assertNoOverflow(view);
					const rendered = await view
						.locator(".directory-grid")
						.evaluate(
							(node) =>
								getComputedStyle(node).gridTemplateColumns.split(" ").length,
						);
					assert.equal(rendered, columns);
					assert.equal(await view.locator("main h1").count(), 1);
					assert.equal(await view.locator("header nav").count(), 1);
					assert.equal(await view.locator("footer").count(), 1);
					const fontUrl = await view
						.locator("link[rel=preload][as=font]")
						.first()
						.getAttribute("href");
					assert.equal(
						fontUrl,
						`${base()}/${locale === "en" ? "inter-latin" : "vazirmatn-arabic"}.woff2`,
					);
					const fontResponse = await view.request.get(
						new URL(fontUrl, url).href,
					);
					assert.ok(fontResponse.ok());
					assert.equal(fontResponse.headers()["content-type"], "font/woff2");
					await view.evaluate(() => document.fonts.ready);
					assert.ok(
						await view.evaluate(() =>
							[...document.fonts].some((font) => font.status === "loaded"),
						),
					);
					if (process.env.M1_SCREENSHOTS) {
						await view.screenshot({
							path: `${process.env.M1_SCREENSHOTS}/${locale}-${color}-${name}.png`,
							fullPage: true,
						});
					}
					if (name === "mobile")
						await accessibility(view, `${locale} ${color} ${name}`);
					await view.context().close();
				}

				// Reproduce a 1024 × 900 viewport at 200% page zoom for layout.
				const zoom = await browser.newPage({
					colorScheme: color,
					viewport: { width: 512, height: 450 },
					deviceScaleFactor: 2,
				});
				await zoom.goto(`${url}${locale}/`);
				await assertLocale(zoom, locale);
				await assertNoOverflow(zoom);
				await zoom.locator(".intro").evaluate((intro) => {
					const technicalTerm = document.createElement("bdi");
					technicalTerm.lang = "en";
					technicalTerm.dir = "ltr";
					technicalTerm.textContent = "TransformerPipeline".repeat(12);
					for (const target of [intro, document.querySelector(".section-link p")]) {
						target.replaceChildren(
							"این متن آزمایشی برای بررسی نمایش متن فارسی و انگلیسی است. ".repeat(4),
							technicalTerm.cloneNode(true),
							" سپس متن فارسی ادامه پیدا می‌کند.",
						);
					}
				});
				await zoom.evaluate(() => document.fonts.ready);
				await assertNoOverflow(zoom);
				for (const selector of [".intro", ".section-link p"]) {
					assert.ok(await zoom.locator(selector).first().evaluate(
						(node) => node.scrollWidth <= node.clientWidth,
					));
				}
				await zoom.keyboard.press("Tab");
				assert.equal(await zoom.locator(":focus").getAttribute("href"), "#main-content");
				await zoom.context().close();
				console.log(locale, color, "1024px and 200% reflow with mixed text passed");
			}
			const narrow = await browser.newPage({
				viewport: { width: 320, height: 740 },
			});
			await narrow.goto(`${url}${locale}/`);
			await assertNoOverflow(narrow);
			for (const route of routes) {
				const path = `${url}${locale}/${route}/`;
				await narrow.locator(`nav a[href="${new URL(path).pathname}"]`).click();
				await narrow.waitForURL(path);
				await assertLocale(narrow, locale);
				await assertNoOverflow(narrow);
				assert.equal(
					await narrow.locator("nav [aria-current=page]").getAttribute("href"),
					new URL(path).pathname,
				);
				assert.equal(await narrow.locator("h1").count(), 1);
				assert.equal(
					await narrow.locator('meta[name="description"]').count(),
					1,
				);
				assert.ok((await narrow.title()).includes("Matin Nosraty"));
				if (route === "projects")
					await accessibility(narrow, `${locale} section`);
			}
			await narrow.context().close();
		}
		assert.equal(
			(
				await fetch(`${url}icon.svg`, { signal: AbortSignal.timeout(5000) })
			).headers.get("content-type"),
			"image/svg+xml",
		);
		assert.equal(
			(await fetch(`${url}en/unknown/`, { signal: AbortSignal.timeout(5000) }))
				.status,
			404,
		);
		console.log(
			url,
			"M1 localization, themes, navigation, layout and accessibility passed",
		);
	});
} finally {
	await closeHttpServer(server);
}
