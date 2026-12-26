export const metadata = {
	robots: { index: false, follow: false },
	title: "Portfolio",
};
export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" dir="ltr">
			<body>{children}</body>
		</html>
	);
}
