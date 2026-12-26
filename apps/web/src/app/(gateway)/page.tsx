export default function Page() {
	const base = process.env.SITE_BASE_PATH ?? "";
	return (
		<main>
			<h1>Portfolio</h1>
			<a href={`${base}/en/`}>English</a> ·{" "}
			<a href={`${base}/fa/`} lang="fa" dir="rtl">
				فارسی
			</a>
		</main>
	);
}
