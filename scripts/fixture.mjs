/** @returns {{title:string,draft:true}} */
export function parseFixture(text) {
	const data = JSON.parse(text);
	if (
		data?.draft !== true ||
		typeof data.title !== "string" ||
		!data.title.startsWith("M0-DRAFT-") ||
		Object.keys(data).length !== 2
	)
		throw Error("Invalid M0 draft");
	return data;
}
