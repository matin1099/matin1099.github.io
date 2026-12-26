import { createServer } from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";
import { base } from "./base.mjs";
const out = "apps/web/out/";
const files = new Set(
	readdirSync(out, { recursive: true, withFileTypes: true })
		.filter((f) => f.isFile())
		.map((f) =>
			join(f.parentPath, f.name).replaceAll("\\", "/").slice(out.length),
		),
);
const types = {
	".html": "text/html",
	".js": "text/javascript",
	".txt": "text/plain",
	".css": "text/css",
	".json": "application/json",
};
export function preview() {
	return createServer((req, res) => {
		const url = req.url.split("?")[0];
		const file =
			url.slice(base().length + 1) + (url.endsWith("/") ? "index.html" : "");
		if (!url.startsWith(`${base()}/`) || !files.has(file)) {
			res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
			return res.end(readFileSync(`${out}404.html`));
		}
		res.setHeader("Content-Type", `${types[extname(file)]}; charset=utf-8`);
		res.end(readFileSync(out + file));
	}).listen(4173, "127.0.0.1");
}
if (import.meta.main) {
	preview();
	console.log(`http://127.0.0.1:4173${base()}/`);
}
