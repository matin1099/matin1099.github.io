import { test } from "node:test";
import assert from "node:assert/strict";
import { base } from "../scripts/base.mjs";
import { parseFixture } from "../scripts/fixture.mjs";
test("Pages prefix", () => {
	for (const path of ["", "/repo"]) assert.equal(base(path), path);
	for (const path of ["//host", "/../", "/..", "/repo/", "repo", "/x?"])
		assert.throws(() => base(path));
});
test("fixtures must stay labeled drafts", () => {
	for (const text of [
		"null",
		"{}",
		'{"title":"M0-DRAFT-test","draft":false}',
		'{"title":"test","draft":true}',
	])
		assert.throws(() => parseFixture(text));
});
