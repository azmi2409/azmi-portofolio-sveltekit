// Shared state for the site's small surprises. DotWave reads `night` and `charged` every frame,
// LocalTime sets `night`, and EasterEggs renders `note` and the lightning flash.
export const fx = $state({
	night: false,
	charged: false,
	strike: 0,
	note: null as { id: number; text: string; href?: string } | null
});

let chargeTimer: ReturnType<typeof setTimeout> | undefined;
let noteTimer: ReturnType<typeof setTimeout> | undefined;

/** Lightning strike: every dot field turns electric for `ms`. */
export function charge(ms = 5000) {
	fx.charged = true;
	fx.strike += 1;
	clearTimeout(chargeTimer);
	chargeTimer = setTimeout(() => (fx.charged = false), ms);
}

export function notify(text: string, href?: string, ms = 5000) {
	fx.note = { id: Date.now(), text, href };
	clearTimeout(noteTimer);
	noteTimer = setTimeout(() => (fx.note = null), ms);
}
