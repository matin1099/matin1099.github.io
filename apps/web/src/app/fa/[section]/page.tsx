import { notFound } from "next/navigation";
import { copy, sections } from "../../copy";
import { SectionPage } from "../../site";

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return sections.map((section) => ({ section }));
}

async function getSection(params: Props["params"]) {
	const { section } = await params;
	const match = sections.find((item) => item === section);
	if (!match) notFound();
	return match;
}

export async function generateMetadata({ params }: Props) {
	const section = await getSection(params);
	return {
		title: copy.fa.labels[section],
		description: copy.fa.descriptions[section],
	};
}

export default async function Page({ params }: Props) {
	return <SectionPage locale="fa" section={await getSection(params)} />;
}
