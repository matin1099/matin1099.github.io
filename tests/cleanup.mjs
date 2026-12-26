import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import {
	closeHttpServer,
	startPreview,
	withBrowser,
} from "../scripts/test-lifecycle.mjs";

const existing = createServer().listen(0, "127.0.0.1");
try {
	await once(existing, "listening");
	await assert.rejects(startPreview({ port: existing.address().port }), {
		code: "EADDRINUSE",
	});
	assert.ok(existing.listening);
} finally {
	await closeHttpServer(existing);
}

for (const mode of ["success", "failure", "timeout"]) {
	const preview = await startPreview({ port: 0 });
	const url = `http://127.0.0.1:${preview.address().port}/`;
	let child;
	let context;
	try {
		const run = withBrowser(
			async (browser, ownedChild) => {
				child = ownedChild;
				context = await browser.newContext();
				if (mode === "failure")
					throw new Error("Intentional browser test failure");
				if (mode === "timeout") await new Promise(() => {});
				await (await context.newPage()).goto(url);
			},
			{ timeout: mode === "timeout" ? 1000 : 15000 },
		);
		if (mode === "success") await run;
		else
			await assert.rejects(
				run,
				mode === "timeout" ? /timed out/ : /Intentional/,
			);
		assert.ok(child && (child.exitCode !== null || child.signalCode !== null));
		assert.deepEqual(context.pages(), []);
	} finally {
		await closeHttpServer(preview);
	}
	await assert.rejects(fetch(url, { signal: AbortSignal.timeout(2000) }));
	console.log(mode, "browser process, context and preview closed");
}
