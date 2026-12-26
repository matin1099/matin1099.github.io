import { spawn, execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { preview } from "vite";

export const host = "127.0.0.1";
export const origin = "http://127.0.0.1:5173";
export const api = "http://127.0.0.1:8081/api/v1";
const here = import.meta.dirname;
const bundle = dirname(fileURLToPath(import.meta.resolve("decap-cms")));
const proxy = fileURLToPath(import.meta.resolve("decap-server"));

export async function start(repo) {
	if (!existsSync(repo)) {
		mkdirSync(resolve(repo, "content"), { recursive: true });
		mkdirSync(resolve(repo, "media"));
		copyFileSync("tests/fixture.json", resolve(repo, "content/draft.json"));
		execFileSync("git", ["init", "-q", "-b", "main"], { cwd: repo });
	}
	if (!existsSync(resolve(repo, ".git")))
		throw Error("Missing fixture repository");
	// Only serve the prebuilt distribution and the two shell files.
	const dist = resolve(".local/editor");
	mkdirSync(dist, { recursive: true });
	for (const file of readdirSync(bundle).filter((f) =>
		/^[\w.-]+\.decap-cms\.js$|^decap-cms\.(js|css)$/.test(f),
	)) {
		copyFileSync(resolve(bundle, file), resolve(dist, file));
	}
	for (const file of ["index.html", "config.yml"])
		copyFileSync(resolve(here, file), resolve(dist, file));
	const ui = await preview({
		configFile: false,
		root: here,
		appType: "mpa",
		build: { outDir: dist },
		preview: {
			host,
			port: 5173,
			strictPort: true,
			cors: false,
			headers: {
				"Content-Security-Policy":
					"default-src 'self' blob: data:; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' http://127.0.0.1:8081; frame-ancestors 'none'",
			},
		},
	});
	const child = spawn(process.execPath, [proxy], {
		cwd: repo,
		env: {
			...process.env,
			MODE: "fs",
			PORT: "8081",
			BIND_HOST: host,
			ORIGIN: origin,
			GIT_REPO_DIRECTORY: repo,
		},
		stdio: ["ignore", "pipe", "inherit"],
	});
	child.stdout.pipe(process.stdout);
	const close = () => {
		child.kill();
		ui.httpServer.close();
	};
	try {
		await new Promise((ok, fail) => {
			child.once("error", fail);
			child.once("exit", () => {
				ui.httpServer.close();
				fail(Error("Proxy stopped. Check port 8081."));
			});
			child.stdout.on("data", (data) => {
				if (data.toString().includes("listening on")) ok();
			});
		});
	} catch (e) {
		close();
		throw e;
	}
	console.log("Local saves only:", origin, repo);
	return close;
}
if (import.meta.main) {
	const close = await start(resolve(".local/fixture"));
	for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, close);
}
