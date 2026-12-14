<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { shareCard } from '#lib/seo.ts';

	let {
		url = shareCard.url,
		width = shareCard.width,
		height = shareCard.height,
		alt = m.templates_share_image_alt()
	}: { url?: string; width?: number; height?: number; alt?: string } = $props();
</script>

<svelte:head>
	<meta property="og:image" content={url} />
	{#if width && height}
		<meta property="og:image:width" content={String(width)} />
		<meta property="og:image:height" content={String(height)} />
	{/if}
	<meta property="og:image:alt" content={alt} />
	<meta name="twitter:image" content={url} />
	<meta name="twitter:image:alt" content={alt} />
</svelte:head>
