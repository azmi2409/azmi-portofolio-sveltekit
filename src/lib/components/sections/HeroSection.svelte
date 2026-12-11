<script lang="ts">
	import { onMount } from 'svelte';
	import LocalTime from '#lib/components/LocalTime.svelte';
	let hero: HTMLElement;

	onMount(() => {
		const enabled = window.matchMedia(
			'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
		);
		let frame = 0;
		const move = (event: PointerEvent) => {
			if (!enabled.matches) return;
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const bounds = hero.getBoundingClientRect();
				hero.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
				hero.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
				hero.classList.add('spot-on');
			});
		};
		const leave = () => {
			cancelAnimationFrame(frame);
			hero.classList.remove('spot-on');
		};
		hero.addEventListener('pointermove', move);
		hero.addEventListener('pointerleave', leave);
		return () => {
			leave();
			hero.removeEventListener('pointermove', move);
			hero.removeEventListener('pointerleave', leave);
		};
	});
</script>


		</div>
	</div>
</section>

<style>
		display: grid;
	}

	}
	}
		display: block;
	}

		display: grid;
	}
	}
	}
	}

		}
		}
	}

		}
	}
</style>
