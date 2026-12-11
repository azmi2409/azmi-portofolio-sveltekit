<script lang="ts">
	import { onMount } from 'svelte';
	import { flip } from 'svelte/animate';
	import type { Project } from '#lib/types/portfolio.ts';


	let category = $state('All');
	let reduced = $state(true);
	const categories = ['All', 'Web App', 'OS Library', 'API / Gateway'] as const;
		projects.filter((project) => category === 'All' || project.category === category)
	);
	const countFor = (item: string) =>
		item === 'All' ? projects.length : projects.filter((p) => p.category === item).length;

	onMount(() => {
		const query = window.matchMedia('(prefers-reduced-motion: reduce)');
		const sync = () => (reduced = query.matches);
		sync();
		query.addEventListener('change', sync);
	});
</script>

	</div>

				</div>
</section>

<style>
	}
		gap: var(--space-m);
	}
	}
		max-width: 38rem;
	}

		display: flex;
		flex-wrap: wrap;
		align-items: center;
	}
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
		border-radius: 999px;
		font-weight: 600;
		cursor: pointer;
		transition:
	}
	}
		background: var(--foreground);
		color: var(--background);
	}
	}
	}

	}
	}
		display: block;
		overflow: hidden;
	}
	}
	}
	}
	}
		line-height: 1.15;
	}
	}
	}
	}
		display: flex;
		flex-wrap: wrap;
	}
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
	}

		}
		}
		}
	}
		}
	}
</style>
