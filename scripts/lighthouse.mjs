import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { base } from "./base.mjs";
import {
	closeHttpServer,
	startPreview,
	withBrowser,
} from "./test-lifecycle.mjs";

const require = createRequire(resolve(".local/lighthouse-tool/package.json"));
const lighthousePath = require.resolve("lighthouse");
const { default: lighthouse } = await import(
	pathToFileURL(lighthousePath).href
);
const { connect } = createRequire(lighthousePath)("puppeteer-core");
const repeats = Number(process.argv[2] ?? 3);
if (!Number.isSafeInteger(repeats) || repeats < 1)
	throw new Error("Provide a positive number of audits per page.");
await mkdir(".local", { recursive: true });
const output = await mkdtemp(resolve(".local/lighthouse-run-"));
console.log("Lighthouse reports", output);

async function endpoint(child) {
	const profile = child.spawnargs.find((arg) =>
		arg.startsWith("--user-data-dir="),
	);
	const portFile = join(
		profile.slice("--user-data-dir=".length),
		"DevToolsActivePort",
	);
	for (let attempt = 0; attempt < 50; attempt++) {
		try {
			const [port, path] = (await readFile(portFile, "utf8"))
				.trim()
				.split(/\r?\n/);
			if (port && path) return `ws://127.0.0.1:${port}${path}`;
		} catch (error) {
			if (error.code !== "ENOENT") throw error;
		}
		await delay(100);
	}
	throw new Error(`Missing Chromium DevTools endpoint in ${dirname(portFile)}`);
}

for (const [label, gzip] of [
	["raw", false],
	["gzip", true],
]) {
	const server = await startPreview({ port: 0, gzip });
	try {
		for (let run = 1; run <= repeats; run++) {
			for (const locale of ["en", "fa"]) {
				const url = `http://127.0.0.1:${server.address().port}${base()}/${locale}/`;
				await withBrowser(
					async (_, child) => {
						const connection = await connect({
							browserWSEndpoint: await endpoint(child),
							protocolTimeout: 20000,
						});
						try {
							const page = await connection.newPage();
							const result = await lighthouse(
								url,
								{ output: "json", logLevel: "error" },
								undefined,
								page,
							);
							if (!result || result.lhr.runtimeError)
								throw new Error(
									result?.lhr.runtimeError?.message ??
										"Missing Lighthouse report",
								);
							await writeFile(
								join(output, `lighthouse-${label}-${locale}-${run}.json`),
								result.report,
							);
							console.log(`Lighthouse ${label} ${locale} run ${run} complete`);
						} finally {
							await connection.disconnect();
						}
					},
					{ args: ["--remote-debugging-port=0"], timeout: 90000 },
				);
			}
		}
	} finally {
		await closeHttpServer(server);
	}
}
