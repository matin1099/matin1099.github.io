import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { start, origin, api } from "../apps/cms/server.mjs";
import { parseFixture } from "../scripts/fixture.mjs";
mkdirSync(".local", { recursive: true });
const repo = resolve(mkdtempSync(".local/proof-"), "repo");
const close = await start(repo);
const git = (...args) =>
	execFileSync("git", args, { cwd: repo, encoding: "utf8" }).trim();
let browser;
try {
	if (process.platform === "win32") {
		const sockets = execFileSync("netstat", ["-ano", "-p", "tcp"], {
			encoding: "utf8",
		})
			.split(/\r?\n/)
			.filter((line) => /LISTENING/.test(line) && /:(5173|8081)\s/.test(line));
		console.log(sockets);
		assert.deepEqual(
			sockets.map((line) => line.trim().split(/\s+/)[1]).sort(),
			["127.0.0.1:5173", "127.0.0.1:8081"],
		);
	}
	git("add", "--", "content/draft.json");
	const head = git("symbolic-ref", "HEAD");
	const refs = git("for-each-ref");
	const index = git("ls-files", "--stage");
	writeFileSync(resolve(repo, "media/M0-UNUSED.png"), "M0-UNUSED");
	const post = (from, body) =>
		fetch(api, {
			method: "POST",
			headers: { Origin: from, "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
	const rejected = await post("http://127.0.0.1:5174", { action: "info" });
	console.log("Wrong origin", rejected.status);
	assert.equal(rejected.status, 403);
	const outside = await post(origin, {
		action: "getEntry",
		branch: "main",
		params: { branch: "main", path: "../outside.json" },
	});
	assert.equal(outside.status, 422);
	console.log("Outside", outside.status, await outside.text());
	browser = await chromium.launch({ channel: "msedge" });
	const page = await browser.newPage();
	page.setDefaultTimeout(5000);
	const external = [];
	page.on("request", (request) => {
		if (
			/^https?:/.test(request.url()) &&
			![origin, new URL(api).origin].includes(new URL(request.url()).origin)
		)
			external.push(request.url());
	});
	await page.goto(origin);
	await page.getByText("Login", { exact: true }).click();
	await page.getByText("Local draft", { exact: true }).first().click();
	await page
		.locator('input[value="M0-DRAFT-local-only"]')
		.fill("M0-DRAFT-saved");
	await page.getByText("Publish", { exact: true }).first().click();
	const saved = page.waitForResponse(
		(r) =>
			r.url() === api && r.request().postDataJSON()?.action === "persistEntry",
	);
	await page.getByText("Publish now", { exact: true }).click();
	assert.ok((await saved).ok());
	const draft = parseFixture(
		readFileSync(resolve(repo, "content/draft.json"), "utf8"),
	);
	assert.equal(draft.title, "M0-DRAFT-saved");
	assert.equal(git("symbolic-ref", "HEAD"), head);
	assert.equal(git("for-each-ref"), refs);
	assert.equal(git("ls-files", "--stage"), index);
	assert.equal(git("diff", "--name-only"), "content/draft.json");
	assert.equal(git("remote"), "");
	assert.deepEqual(external, []);
	console.log("Unchanged HEAD", head, git("status", "--short"), draft);
} finally {
	close();
	await browser?.close();
}
