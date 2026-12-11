/**
 * Adds `is-in` to every `[data-reveal]` inside `root` the first time it scrolls into view.
 * CSS (app.css) owns the motion; until this runs (it adds `reveal-ready`), content is simply visible.
 */
export function reveal(root: HTMLElement) {
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('is-in');
				observer.unobserve(entry.target);
			}
		},
		{ threshold: 0 }
	);
	for (const target of root.querySelectorAll('[data-reveal]')) observer.observe(target);
	document.documentElement.classList.add('reveal-ready');
	return () => observer.disconnect();
}
