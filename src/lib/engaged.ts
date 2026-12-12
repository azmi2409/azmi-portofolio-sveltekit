/**
 * Resolves after the visitor's first scroll, pointer move, touch or key press, once the
 * browser is next idle.
 *
 * The dot fields load three.js (about 190 KB gzipped) and run a render loop. Starting that work
 * during page load blocks the main thread while the page is still becoming interactive, so the
 * fields wait for the first sign of a person, then for idle time so the input that woke them
 * is handled first. Until then the hero shows a CSS dot pattern. One shared promise: every field
 * starts from the same event.
 */
let engaged: Promise<void> | undefined;

const events = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'] as const;

export function whenEngaged(): Promise<void> {
	if (engaged) return engaged;
	const { promise, resolve } = Promise.withResolvers<void>();
	engaged = promise;
	const done = () => {
		for (const name of events) window.removeEventListener(name, done, true);
		idle(resolve);
	};
	for (const name of events) window.addEventListener(name, done, { capture: true, passive: true });
	return promise;
}

/** Runs `fn` when the main thread is idle (falls back to a short timeout in Safari). */
export function idle(fn: () => void) {
	if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 1500 });
	else setTimeout(fn, 200);
}

/** Runs each field's setup in its own idle slot, so two fields never build in the same task. */
let queue = Promise.resolve();
export function inTurn<T>(fn: () => T): Promise<T> {
	const run = queue.then(() => {
		const { promise, resolve } = Promise.withResolvers<T>();
		idle(() => resolve(fn()));
		return promise;
	});
	queue = run.then(
		() => undefined,
		() => undefined
	);
	return run;
}
