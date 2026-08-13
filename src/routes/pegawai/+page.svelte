<script lang="ts">
	import { onMount } from "svelte";
	import { apiFetch } from "$lib/api";
	import type { PegawaiListItem, PageResponse } from "$lib/types";
	import { Button, Search, Pagination, InlineLoading, Select, SelectItem } from "carbon-components-svelte";

	let page = $state(1);
	let perPage = $state(15);
	let search = $state("");
	let status = $state("");
	let rows = $state<PegawaiListItem[]>([]);
	let total = $state(0);
	let loading = $state(true);
	let error = $state("");

	async function load() {
		loading = true;
		error = "";
		try {
			const params = new URLSearchParams({ page: String(page), per_page: String(perPage) });
			if (search) params.set("search", search);
			if (status) params.set("status", status);
			const res = await apiFetch<PageResponse<PegawaiListItem>>(`/api/pegawai?${params}`);
			rows = res.data;
			total = res.total;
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

	async function remove(uuid: string) {
		if (!confirm("Yakin hapus pegawai ini?")) return;
		try {
			await apiFetch(`/api/pegawai/${uuid}`, { method: "DELETE" });
			await load();
		} catch (err) {
			alert(err instanceof Error ? err.message : "Gagal menghapus");
		}
	}
</script>

<h1>Pegawai</h1>

<div class="toolbar">
	<Search labelText="Cari" placeholder="Cari NIP/nama" bind:value={search} on:input={() => (page = 1)} />
	<Select labelText="Status" bind:value={status}>
		<SelectItem value="" text="Semua" />
		<SelectItem value="aktif" text="Aktif" />
		<SelectItem value="non aktif" text="Non Aktif" />
	</Select>
	<Button kind="primary" href="/pegawai/form">Tambah Pegawai</Button>
</div>

{#if loading}
	<InlineLoading description="Memuat..." />
{:else if error}
	<p class="error">{error}</p>
{:else}
	<table class="data-table">
		<thead>
			<tr>
				<th>NIP</th>
				<th>Nama</th>
				<th>Jabatan</th>
				<th>Status</th>
				<th>Bidang</th>
				<th>Pangkat/Golongan</th>
				<th>Aksi</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.uuid)}
				<tr>
					<td>{row.nip}</td>
					<td>{row.nama}</td>
					<td>{row.jabatan ?? ""}</td>
					<td>{row.status}</td>
					<td>{row.bidang ?? ""}</td>
					<td>{row.pangkat_golongan ?? ""}</td>
					<td class="actions">
						<Button size="small" kind="tertiary" href={`/pegawai/${row.uuid}/edit`}>Ubah</Button>
						<Button size="small" kind="danger-tertiary" onclick={() => remove(row.uuid)}>Hapus</Button>
					</td>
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
		justify-content: flex-end;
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
