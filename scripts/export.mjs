import { readFileSync, readdirSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { base } from "./base.mjs";
const out = "apps/web/out/";
for (const file of readdirSync(out, { recursive: true })) {
	if (statSync(out + file).isDirectory()) continue;
	const name = file.replaceAll("\\", "/");
	assert.match(
		name,
		/^(?:_next\/static\/.+\.(?:js|css|json)|(?:(?:en|fa|404|_not-found)\/)?(?:index\.html|404\.html|index\.txt|__next\._tree\.txt|__next\.[\w!-]+\/__PAGE__\.txt))$/,
		name,
	);
	assert.doesNotMatch(
		`${name}\n${readFileSync(out + file, "utf8")}`,
		/decap-cms|decap-server|git-gateway|local_backend|M0-DRAFT-|M0-UNUSED|config\.yml|\/api\/v1|BEGIN PRIVATE KEY/i,
		name,
	);
}
for (const route of ["", "en/", "fa/"]) {
	const html = readFileSync(`${out + route}index.html`, "utf8");
	assert.ok(
		html.includes(
			route === "fa/"
				? '<html lang="fa" dir="rtl"'
				: '<html lang="en" dir="ltr"',
		),
	);
	assert.match(html, /noindex/);
	const scripts = new Set(
		[...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+\.js)"/g)].map(
			(m) => m[1],
		),
	);
	assert.ok(scripts.size);
	let raw = 0,
		gzip = 0;
	for (const url of scripts) {
		assert.ok(url.startsWith(`${base()}/_next/`), url);
		const bytes = readFileSync(out + url.slice(base().length + 1));
		raw += bytes.length;
		gzip += gzipSync(bytes).length;
	}
	console.log(`${base()}/${route}`, { raw, gzip });
}
