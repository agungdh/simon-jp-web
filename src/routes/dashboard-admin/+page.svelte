<script lang="ts">
	import { onMount } from "svelte";
	import { apiFetch } from "$lib/api";
	import type { AdminSummary, AdminRekapRow, PageResponse, AdminDetailItem } from "$lib/types";
	import { Button, Select, SelectItem, Tile, InlineLoading, Modal } from "carbon-components-svelte";
	import { formatDate } from "$lib/utils";

	let tahun = $state(new Date().getFullYear());
	let module = $state("");
	let quarter = $state("");
	let summary = $state<AdminSummary | null>(null);
	let rows = $state<AdminRekapRow[]>([]);
	let page = $state(1);
	let perPage = $state(15);
	let total = $state(0);
	let loading = $state(true);
	let error = $state("");
	let detailOpen = $state(false);
	let detailLoading = $state(false);
	let detailRows = $state<AdminDetailItem[]>([]);
	let detailName = $state("");
	let detailNip = $state("");

	const years = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() - i);

	async function loadSummary() {
		const res = await apiFetch<{ data: AdminSummary }>(`/api/admin/dashboard?tahun=${tahun}`);
		summary = res.data;
	}

	async function loadTable() {
		loading = true;
		error = "";
		try {
			const params = new URLSearchParams({ tahun: String(tahun), page: String(page), per_page: String(perPage) });
			if (module) params.set("module", module);
			const res = await apiFetch<PageResponse<AdminRekapRow>>(`/api/admin/dashboard/datatable?${params}`);
			rows = res.data;
			total = res.total;
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal memuat data";
		} finally {
			loading = false;
		}
	}

	onMount(async () => {
		await Promise.all([loadSummary(), loadTable()]);
	});

	$effect(() => {
		loadSummary();
	});

	$effect(() => {
		loadTable();
	});

	async function openDetail(row: AdminRekapRow) {
		detailName = row.nama;
		detailNip = row.nip;
		detailOpen = true;
		detailLoading = true;
		try {
			const params = new URLSearchParams({ pegawai_uuid: row.uuid, tahun: String(tahun) });
			if (module) params.set("module", module);
			const res = await apiFetch<{ data: AdminDetailItem[] }>(`/api/admin/dashboard/detail?${params}`);
			detailRows = res.data;
		} finally {
			detailLoading = false;
		}
	}

	function printURL(kind: string) {
		const params = new URLSearchParams({ tahun: String(tahun) });
		return `/api/admin/dashboard/${kind}?${params}`;
	}
</script>

<h1>Dashboard Admin</h1>

<div class="grid">
	<Tile><h3 class="num">{summary?.pegawai ?? 0}</h3><p>Jumlah Pegawai</p></Tile>
	<Tile><h3 class="num">{summary?.diklat ?? 0}</h3><p>Jumlah Jam Diklat</p></Tile>
	<Tile><h3 class="num">{summary?.ppm ?? 0}</h3><p>Jumlah Jam PPM</p></Tile>
	<Tile><h3 class="num">{summary?.lain_lain ?? 0}</h3><p>Jumlah Jam Lain-Lain</p></Tile>
</div>

<div class="panel">
	<h3>Rekapitulasi Pegawai</h3>
	<div class="toolbar">
		<a href={`/api/admin/dashboard/print?tahun=${tahun}`} target="_blank">
			<Button kind="secondary">Cetak Rekap JP</Button>
		</a>
		<a href={`/api/admin/dashboard/print-pks?tahun=${tahun}`} target="_blank">
			<Button kind="secondary">Cetak Rekap PKS</Button>
		</a>
		<Select labelText="Cetak PKS Triwulan" bind:value={quarter}>
			<SelectItem value="" text="Pilih Triwulan" />
			<SelectItem value="1" text="Triwulan I" />
			<SelectItem value="2" text="Triwulan II" />
			<SelectItem value="3" text="Triwulan III" />
			<SelectItem value="4" text="Triwulan IV" />
		</Select>
		{#if quarter}
			<a href={`/api/admin/dashboard/print-pks-quarterly?tahun=${tahun}&triwulan=${quarter}`} target="_blank">
				<Button kind="secondary">Unduh</Button>
			</a>
		{/if}
	</div>

	<div class="filters">
		<Select labelText="Tahun" bind:value={tahun}>
			{#each years as y (y)}
				<SelectItem value={y} text={String(y)} />
			{/each}
		</Select>
		<Select labelText="Modul" bind:value={module}>
			<SelectItem value="" text="Semua" />
			<SelectItem value="diklat" text="Diklat" />
			<SelectItem value="ppm" text="PPM" />
			<SelectItem value="seminar" text="Seminar" />
			<SelectItem value="webinar" text="Webinar" />
			<SelectItem value="lc" text="LC" />
		</Select>
	</div>

	{#if loading}
		<InlineLoading description="Memuat..." />
	{:else}
		<table class="data-table">
			<thead>
				<tr>
					<th>NIP</th>
					<th>Nama</th>
					<th>Triwulan I</th>
					<th>Triwulan II</th>
					<th>Triwulan III</th>
					<th>Triwulan IV</th>
					<th>Total JP</th>
				</tr>
			</thead>
			<tbody>
				{#each rows as row (row.uuid)}
					<tr onclick={() => openDetail(row)} tabindex="0" onkeydown={(e) => e.key === "Enter" && openDetail(row)}>
						<td>{row.nip}</td>
						<td>{row.nama}</td>
						<td>{row.triwulan_1}</td>
						<td>{row.triwulan_2}</td>
						<td>{row.triwulan_3}</td>
						<td>{row.triwulan_4}</td>
						<td>{row.total_jp}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>

<Modal open={detailOpen} modalHeading={`Detail: ${detailName}`} primaryButtonText="Tutup" on:click:button--primary={() => (detailOpen = false)}>
	<p class="muted">NIP: {detailNip}</p>
	{#if detailLoading}
		<InlineLoading description="Memuat..." />
	{:else}
		<table class="data-table">
			<thead>
				<tr><th>No</th><th>Tanggal</th><th>Tipe</th><th>Materi</th><th>Jam</th></tr>
			</thead>
			<tbody>
				{#each detailRows as item, i (item.uuid)}
					<tr>
						<td>{i + 1}</td>
						<td>{formatDate(item.tanggal)}</td>
						<td>{item.tipe}</td>
						<td>{item.materi}</td>
						<td>{item.jumlah_jam}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</Modal>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
		gap: 1rem;
		margin-bottom: 1rem;
	}
	.num {
		font-size: 1.75rem;
		margin: 0 0 0.5rem;
	}
	.panel {
		background: var(--cds-layer);
		padding: 1rem;
	}
	.toolbar {
		display: flex;
		gap: 0.5rem;
		align-items: flex-end;
		margin-bottom: 1rem;
	}
	.filters {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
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
	tbody tr {
		cursor: pointer;
	}
	tbody tr:hover {
		background: var(--cds-layer-hover);
	}
	.muted {
		color: var(--cds-text-secondary);
	}
</style>
