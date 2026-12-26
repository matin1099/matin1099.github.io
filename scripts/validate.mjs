import { readFileSync } from "node:fs";
import { parseFixture } from "./fixture.mjs";
parseFixture(readFileSync("tests/fixture.json", "utf8"));
console.log("M0 draft fixture valid");
