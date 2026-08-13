<script lang="ts">
	import { goto } from "$app/navigation";
	import { auth } from "$lib/auth.svelte";
	import { Button, Form, TextInput, InlineLoading } from "carbon-components-svelte";

	const session = auth();
	let username = $state("");
	let password = $state("");
	let error = $state("");

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		error = "";
		try {
			const user = await session.login(username, password);
			await goto(user.role === "admin" ? "/dashboard-admin" : "/dashboard");
		} catch (err) {
			error = err instanceof Error ? err.message : "Terjadi kesalahan sistem.";
		}
	}
</script>

<div class="login-wrap">
	<div class="login-card">
		<h1>SIMON-JP</h1>
		<p class="subtitle">Perwakilan BPKP Sulawesi Tengah</p>
		<Form on:submit={submit}>
			<div class="field">
				<TextInput
					labelText="Username / NIP"
					bind:value={username}
					required
					autocomplete="username"
				/>
			</div>
			<div class="field">
				<TextInput
					labelText="Password"
					type="password"
					bind:value={password}
					required
					autocomplete="current-password"
				/>
			</div>
			{#if error}
				<p class="error">{error}</p>
			{/if}
			<div class="actions">
				<Button type="submit" kind="primary" disabled={session.loading}>
					{#if session.loading}
						<InlineLoading status="active" description="Memproses..." />
					{:else}
						Masuk
					{/if}
				</Button>
			</div>
		</Form>
	</div>
</div>

<style>
	.login-wrap {
		min-height: 100vh;
		display: grid;
		place-items: center;
		background: var(--cds-background);
	}
	.login-card {
		width: 100%;
		max-width: 26rem;
		padding: 2rem;
		background: var(--cds-layer);
		box-shadow: 0 2px 10px rgb(0 0 0 / 0.1);
	}
	h1 {
		margin: 0;
		font-size: 1.75rem;
	}
	.subtitle {
		margin: 0.25rem 0 1.5rem;
		color: var(--cds-text-secondary);
	}
	.field {
		margin-bottom: 1rem;
	}
	.error {
		color: var(--cds-text-error);
		margin: 0.5rem 0;
	}
	.actions {
		display: flex;
		justify-content: flex-end;
	}
</style>
