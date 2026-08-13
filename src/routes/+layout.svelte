<script lang="ts">
	import "carbon-components-svelte/css/all.css";
	import { auth } from "$lib/auth.svelte";
	import { page } from "$app/state";
	import { onMount } from "svelte";
	import AppShell from "$lib/components/AppShell.svelte";

	let { children } = $props();
	const session = auth();

	onMount(() => {
		session.hydrate();
	});

	const isLogin = $derived(page.url.pathname === "/login");
</script>

{#if isLogin || !session.token}
	{@render children()}
{:else}
	<AppShell>
		{@render children()}
	</AppShell>
{/if}
