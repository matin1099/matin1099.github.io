// Run before paint, then bind progressively enhanced controls after parsing.
export const preferences = `(() => {
	const root = document.documentElement;
	const key = "portfolio-theme";
	const allowed = ["system", "light", "dark"];
	let ephemeral;
	const stored = (name) => {
		try { return localStorage.getItem(name); } catch { return null; }
	};
	const save = (name, value) => {
		try { localStorage.setItem(name, value); return true; } catch { return false; }
	};
	const applyTheme = () => {
		const selected = ephemeral || stored(key);
		const theme = allowed.includes(selected) ? selected : "system";
		if (theme === "system") delete root.dataset.theme;
		else root.dataset.theme = theme;
		const select = document.querySelector("[data-theme-control]");
		if (select) select.value = theme;
	};
	applyTheme();
	root.dataset.preferencesReady = "";
	addEventListener("pageshow", applyTheme);
	addEventListener("storage", (event) => {
		if (event.key === key || event.key === null) {
			ephemeral = undefined;
			applyTheme();
		}
	});
	document.addEventListener("DOMContentLoaded", () => {
		const select = document.querySelector("[data-theme-control]");
		if (select) {
			applyTheme();
			select.addEventListener("change", () => {
				if (!allowed.includes(select.value)) return;
				ephemeral = save(key, select.value) ? undefined : select.value;
				applyTheme();
			});
		}
		document.addEventListener("click", (event) => {
			const link = event.target.closest("[data-set-locale]");
			if (link && !event.defaultPrevented && allowedLocale(link.dataset.setLocale)) {
				save("portfolio-locale", link.dataset.setLocale);
			}
		});
	});
	function allowedLocale(value) { return value === "en" || value === "fa"; }
})();`;

export const gateway = `(() => {
	let saved;
	try { saved = localStorage.getItem("portfolio-locale"); } catch {}
	const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
	const browserLocale = languages.map((language) => language?.toLowerCase().split("-")[0])
		.find((language) => language === "fa" || language === "en");
	const locale = saved === "en" || saved === "fa" ? saved : browserLocale || "en";
	const root = new URL(location.href);
	root.pathname = root.pathname.replace(/\\/?$/, "/");
	location.replace(new URL(locale + "/", root));
})();`;
