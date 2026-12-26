import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { base } from "../scripts/base.mjs";
import { preview } from "../scripts/preview.mjs";
const browser = await chromium.launch({ channel: "msedge" });
const server = preview();
const root = `http://127.0.0.1:4173${base()}/`;
try {
	for (const javaScriptEnabled of [true, false]) {
		const page = await browser.newPage({ javaScriptEnabled });
		const errors = [];
		page.on("response", (r) => {
			if (!r.ok()) errors.push(r.url());
		});
		page.on("requestfailed", (r) => {
			const reason = r.failure()?.errorText;
			if (!javaScriptEnabled && r.url().endsWith(".js") && reason === "csp")
				return;
			errors.push([r.url(), reason]);
		});
		page.on("pageerror", (e) => errors.push(e.message));
		for (const locale of ["en", "fa"]) {
			await page.goto(root);
			const href = await page
				.locator("a")
				.nth(locale === "en" ? 0 : 1)
				.getAttribute("href");
			assert.equal(new URL(href, root).href, `${root + locale}/`);
			await page
				.locator("a")
				.nth(locale === "en" ? 0 : 1)
				.click();
			await page.waitForURL(`${root + locale}/`, { waitUntil: "networkidle" });
			if (javaScriptEnabled)
				console.log(
					locale,
					"JS body bytes",
					await page.evaluate(() =>
						performance
							.getEntriesByType("resource")
							.filter((r) => r.name.endsWith(".js"))
							.reduce((n, r) => n + r.decodedBodySize, 0),
					),
				);
			assert.equal(await page.locator("html").getAttribute("lang"), locale);
		}
		assert.deepEqual(errors, []);
	}
	for (const path of [
		"admin/",
		"config.yml",
		"media/M0-UNUSED.png",
		"missing/",
	])
		assert.equal((await fetch(root + path)).status, 404);
	console.log(root, "static smoke passed");
} finally {
	server.close();
	await browser.close();
}
