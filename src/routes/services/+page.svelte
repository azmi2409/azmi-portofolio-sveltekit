<script lang="ts">
	import ServicePage from '#lib/components/ServicePage.svelte';
</script>

<ServicePage
	lang="en"
	name="AI and automation consulting"
	description="I help teams in Indonesia automate reporting and follow-ups. We test one workflow against the way your team does it today before changing anything else."
>
	<section class="editorial">
		<h2>Where to start</h2>
		<div>
			<p>
				Take a weekly sales report. Someone copies figures from a spreadsheet, checks missing orders
				and writes a summary. A script can reconcile the totals. An AI agent can draft the
				commentary. The person who knows the accounts should review exceptions before the report
				goes out.
			</p>
			<p>
				I’m <a class="inline" href="/about">Azmi Muwahid</a>, a software engineer in Bogor and
				founder of <a class="inline" href="/projects/kilatbot">KilatBot</a>. That project shows how
				I separate scheduled work from actions that need approval.
			</p>
		</div>
	</section>
	<section class="editorial">
		<h2>What you get</h2>
		<div>
			<p>
				We trace one task from input to sign-off. I map the handoffs, data access and failure cases,
				then propose what to automate and what to leave alone.
			</p>
			<p>
				For a pilot, I build a working integration, run it alongside your current process and
				compare time spent, corrections and running costs. You get the test cases, operating
				instructions and a way to switch back.
			</p>
		</div>
	</section>
	<section class="editorial">
		<h2>Do we need an agent?</h2>
		<p>
			Not for fixed rules. A scheduled Rails job may be cheaper and easier to check. For work that
			involves interpreting text or choosing tools, I can connect a model to specific actions
			through the Model Context Protocol (MCP). See how <a
				class="inline"
				href="/projects/ai-clipper-video"
			>
				AIClipper
			</a>
			exposes video editing tools to agents, or read my
			<a class="inline" href="/blog/ruby-ai-agents">comparison of Ruby agent frameworks</a>.
		</p>
	</section>
	<section class="editorial">
		<h2>What should I send?</h2>
		<p>
			Describe the task, how often you do it, which tools you use and what a mistake would cost. A
			made-up example is enough. Leave out customer records, passwords and API keys.
		</p>
	</section>
</ServicePage>
