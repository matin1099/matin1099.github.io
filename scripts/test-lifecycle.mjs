import { once } from "node:events";
import { preview } from "./preview.mjs";

export async function within(promise, ms, label) {
	let timer;
	try {
		return await Promise.race([
			promise,
			new Promise((_, reject) => {
				timer = setTimeout(
					() => reject(new Error(`${label} timed out after ${ms} ms`)),
					ms,
				);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}

export function closeHttpServer(server) {
	return new Promise((resolve, reject) => {
		server.close((error) => {
			if (error && error.code !== "ERR_SERVER_NOT_RUNNING") reject(error);
			else resolve();
		});
		server.closeAllConnections();
	});
}

export async function startPreview(options) {
	const server = preview(options);
	try {
		await within(once(server, "listening"), 5000, "Preview startup");
		return server;
	} catch (error) {
		await closeHttpServer(server);
		throw error;
	}
}

export async function withBrowser(run, { args, timeout = 120000 } = {}) {
	const { chromium } = await import("playwright-core");
	const owner = await chromium.launchServer({
		channel: "msedge",
		headless: true,
		timeout: 15000,
		args,
	});
	let browser;
	try {
		browser = await chromium.connect(owner.wsEndpoint(), { timeout: 5000 });
		return await within(run(browser, owner.process()), timeout, "Browser test");
	} finally {
		try {
			if (browser) {
				await within(
					Promise.all(browser.contexts().map((context) => context.close())),
					3000,
					"Browser context cleanup",
				);
			}
		} finally {
			try {
				await within(owner.close(), 5000, "Browser shutdown");
			} catch {
				await within(owner.kill(), 5000, "Browser termination");
			}
		}
	}
}
