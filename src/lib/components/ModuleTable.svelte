<script lang="ts">
	import { onMount } from "svelte";
	import { Button, Search, Pagination, InlineLoading } from "carbon-components-svelte";
	import { apiFetch } from "$lib/api";
	import { PUBLIC_API_URL } from "$env/static/public";
	import type { PageResponse } from "$lib/types";
	import { formatDate } from "$lib/utils";
	import type { ColumnDef, ModuleConfig } from "$lib/modules";
	import { auth } from "$lib/auth.svelte";

	let { config, moduleKey }: { config: ModuleConfig; moduleKey: string } = $props();

	const session = auth();
	let page = $state(1);
	let perPage = $state(15);
	let search = $state("");
	let total = $state(0);
	let rows = $state<Record<string, unknown>[]>([]);
	let loading = $state(true);
	let error = $state("");
	let lastPage = $state(1);

	function getValue(row: Record<string, unknown>, key: string): unknown {
		return key.split(".").reduce<unknown>((acc, part) => {
			if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[part];
			return undefined;
		}, row);
	}

	async function load() {
		loading = true;
		error = "";
		try {
			const params = new URLSearchParams({ page: String(page), per_page: String(perPage) });
			if (search) params.set("search", search);
			const res = await apiFetch<PageResponse<Record<string, unknown>>>(`${config.endpoint}?${params}`);
			rows = res.data;
			total = res.total;
			lastPage = res.last_page || 1;
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal memuat data";
		} finally {
			loading = false;
		}
	}

	onMount(load);

	$effect(() => {
		load();
	});

	function canWrite() {
		if (!config.adminWrite) return true;
		return session.isAdmin;
	}

	async function remove(uuid: string) {
		if (!confirm("Apakah Anda yakin menghapus data ini?")) return;
		try {
			await apiFetch(`${config.endpoint}/${uuid}`, { method: "DELETE" });
			await load();
		} catch (err) {
			alert(err instanceof Error ? err.message : "Gagal menghapus");
		}
	}

	function downloadUrl(row: Record<string, unknown>) {
		const uuid = row.uuid as string;
		return `${PUBLIC_API_URL}/api/download/${moduleKey}/${uuid}`;
	}
</script>

<div class="toolbar">
	<Search
		labelText="Cari"
		placeholder="Cari..."
		bind:value={search}
		on:input={() => {
			page = 1;
		}}
	/>
	{#if canWrite()}
		<Button kind="primary" href={`/${moduleKey}/form`}>Tambah {config.label}</Button>
	{/if}
</div>

{#if loading}
	<InlineLoading description="Memuat..." />
{:else if error}
	<p class="error">{error}</p>
{:else}
	<table class="data-table">
		<thead>
			<tr>
				{#each config.columns as col (col.key)}
					<th>{col.label}</th>
				{/each}
				{#if canWrite()}
					<th>Aksi</th>
				{/if}
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.uuid as string)}
				<tr>
					{#each config.columns as col (col.key)}
						<td>
							{#if col.key === "filename" && getValue(row, col.key)}
								<a href={downloadUrl(row)} target="_blank" rel="noreferrer">
									{String(getValue(row, col.key))}
								</a>
							{:else if col.format === "date"}
								{formatDate(String(getValue(row, col.key) ?? ""))}
							{:else}
								{String(getValue(row, col.key) ?? "")}
							{/if}
						</td>
					{/each}
					{#if canWrite()}
						<td class="actions">
							<Button size="small" kind="tertiary" href={`/${moduleKey}/${row.uuid as string}/edit`}>
								Ubah
							</Button>
							<Button size="small" kind="danger-tertiary" onclick={() => remove(row.uuid as string)}>
								Hapus
							</Button>
						</td>
					{/if}
				</tr>
			{/each}
		</tbody>
	</table>

	<Pagination
		pageSize={perPage}
		page={page}
		totalItems={total}
		on:update={(e) => {
			page = e.detail.page;
			perPage = e.detail.pageSize;
		}}
	/>
{/if}

<style>
	.toolbar {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		margin-bottom: 1rem;
	}
	.data-table {
		width: 100%;
		border-collapse: collapse;
	}
	.data-table th,
	.data-table td {
		text-align: left;
		padding: 0.5rem;
		border-bottom: 1px solid var(--cds-border-subtle);
	}
	.actions {
		display: flex;
		gap: 0.5rem;
	}
	.error {
		color: var(--cds-text-error);
	}
</style>
