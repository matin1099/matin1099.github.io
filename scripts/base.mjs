export function base(path = process.env.SITE_BASE_PATH ?? "") {
	if (path && !/^\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(path))
		throw Error("Expected empty SITE_BASE_PATH or /repo");
	return path;
}
