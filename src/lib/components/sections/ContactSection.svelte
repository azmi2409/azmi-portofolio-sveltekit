<script lang="ts">
	import { personalEmail, workEmail } from '#lib/config/socialLinks.ts';

	let { standalone = false }: { standalone?: boolean } = $props();
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout>;

	async function copyEmail() {
		try {
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
		}
	}
</script>

		</p>
		</div>
		</p>
	</div>
</section>

<style>
	}
	}
	}
		line-height: 1;
	}
	}
	}
		}
	}
	}
	}
	}
		color: var(--background);
	}
</style>
