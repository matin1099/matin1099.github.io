export const sections = [
	"about",
	"experience",
	"projects",
	"research",
	"blog",
	"cv",
	"contact",
] as const;
export type Section = (typeof sections)[number];
export type Locale = "en" | "fa";

export const copy = {
	en: {
		site: "Matin Nosraty",
		role: "AI & Machine Learning Engineer",
		home: "Home",
		skip: "Skip to content",
		nav: "Main navigation",
		theme: "Color theme",
		themes: ["System", "Light", "Dark"],
		language: "View in Persian",
		intro:
			"Explore my portfolio by topic, from projects and research to experience and writing.",
		explore: "Explore the portfolio",
		footer: "AI & Machine Learning",
		labels: {
			about: "About",
			experience: "Experience",
			projects: "Projects",
			research: "Research",
			blog: "Blog",
			cv: "CV",
			contact: "Contact",
		},
		descriptions: {
			about: "Background and areas of interest.",
			experience: "Professional experience and education.",
			projects: "Engineering projects and technical case studies.",
			research: "Research interests, publications, and related work.",
			blog: "Technical writing and notes.",
			cv: "Professional résumé and qualifications.",
			contact: "Professional contact information.",
		},
		empty: {
			about: "The biography will appear here once it is ready to share.",
			experience: "Experience and education entries have yet to be published.",
			projects: "There are no published project case studies yet.",
			research: "There are no published research entries yet.",
			blog: "There are no published articles yet.",
			cv: "The CV is awaiting publication.",
			contact: "Public contact details are awaiting publication.",
		},
	},
	fa: {
		site: "Matin Nosraty",
		role: "مهندس هوش مصنوعی و یادگیری ماشین",
		home: "صفحهٔ اصلی",
		skip: "رفتن به محتوای اصلی",
		nav: "ناوبری اصلی",
		theme: "حالت نمایش",
		themes: ["سیستم", "روشن", "تیره"],
		language: "نمایش به انگلیسی",
		intro:
			"نمونه‌کارها را مرور کنید؛ از پروژه‌ها و پژوهش‌ها تا سوابق کاری و نوشته‌های فنی.",
		explore: "بخش‌های وب‌سایت",
		footer: "هوش مصنوعی و یادگیری ماشین",
		labels: {
			about: "درباره",
			experience: "سوابق",
			projects: "پروژه‌ها",
			research: "پژوهش",
			blog: "نوشته‌ها",
			cv: "رزومه",
			contact: "تماس",
		},
		descriptions: {
			about: "پیشینه و حوزه‌های علاقه.",
			experience: "سوابق حرفه‌ای و تحصیلی.",
			projects: "پروژه‌های مهندسی و مطالعه‌های موردی.",
			research: "علاقه‌های پژوهشی، انتشارات و فعالیت‌های مرتبط.",
			blog: "نوشته‌ها و یادداشت‌های فنی.",
			cv: "رزومه و شایستگی‌های حرفه‌ای.",
			contact: "راه‌های ارتباط حرفه‌ای.",
		},
		empty: {
			about: "زندگی‌نامه پس از آماده شدن در این بخش منتشر می‌شود.",
			experience: "سوابق حرفه‌ای و تحصیلی هنوز منتشر نشده‌اند.",
			projects: "هنوز مطالعهٔ موردی منتشر نشده است.",
			research: "هنوز مطلب پژوهشی منتشر نشده است.",
			blog: "هنوز نوشته‌ای منتشر نشده است.",
			cv: "رزومه هنوز منتشر نشده است.",
			contact: "اطلاعات تماس عمومی هنوز منتشر نشده است.",
		},
	},
} satisfies Record<
	Locale,
	{
		site: string;
		role: string;
		home: string;
		skip: string;
		nav: string;
		theme: string;
		themes: [string, string, string];
		language: string;
		intro: string;
		explore: string;
		footer: string;
		labels: Record<Section, string>;
		descriptions: Record<Section, string>;
		empty: Record<Section, string>;
	}
>;

export function href(locale: Locale, section?: Section) {
	return `${process.env.SITE_BASE_PATH ?? ""}/${locale}/${section ? `${section}/` : ""}`;
}
