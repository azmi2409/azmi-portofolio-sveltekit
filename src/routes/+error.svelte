<script lang="ts">
	import { page } from '$app/state';

	const notFound = $derived(page.status === 404);
	const heading = $derived(notFound ? 'This page does not exist.' : 'Something went wrong.');
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Error'} — Azmi Muwahid</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="px-6 py-32">
	<div class="mx-auto max-w-3xl">
		<p class="section-index mb-8"><b>({page.status})</b> {notFound ? 'Not found' : 'Error'}</p>
		<h1 class="text-4xl leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl">{heading}</h1>
		<p class="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
			{notFound
				? 'The link may be old, or the page moved. These are good places to start.'
				: 'Try again in a moment, or go back to a page that works.'}
		</p>
		<ul class="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg">
			<li><a href="/" class="link-sweep text-foreground">Home</a></li>
			<li><a href="/projects" class="link-sweep text-foreground">Projects</a></li>
			<li><a href="/about" class="link-sweep text-foreground">About</a></li>
			<li><a href="/contact" class="link-sweep text-foreground">Contact</a></li>
		</ul>
	</div>
</section>
