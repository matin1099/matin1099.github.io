import { base } from "../../scripts/base.mjs";
/** @type {import('next').NextConfig} */
export default {
	output: "export",
	trailingSlash: true,
	basePath: base(),
	devIndicators: false,
};
