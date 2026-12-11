/**
 * Adds `is-in` to every `[data-reveal]` and `.shutter` inside `root` the first time it enters
 * the viewport. CSS (app.css) owns the motion; without this script the content is simply visible.
 */
export function reveal(root: HTMLElement) {
	const targets = root.querySelectorAll<HTMLElement>('[data-reveal], .shutter');
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('is-in');
				observer.unobserve(entry.target);
			}
		},
		{ rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
	);
	for (const target of targets) observer.observe(target);
	return { destroy: () => observer.disconnect() };
}
