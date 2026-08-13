<script lang="ts">
	import { onMount } from "svelte";
	import { apiFetch } from "$lib/api";
	import type { EmployeeDashboard } from "$lib/types";
	import { Tile, StructuredList, StructuredListHead, StructuredListRow, StructuredListCell, StructuredListBody, Select, SelectItem } from "carbon-components-svelte";
	import { formatDate } from "$lib/utils";

	let tahun = $state(new Date().getFullYear());
	let data = $state<EmployeeDashboard | null>(null);
	let moduleFilter = $state("");
	let error = $state("");

	const years = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() - i);

	async function load() {
		error = "";
		try {
			const res = await apiFetch<{ data: EmployeeDashboard }>(`/api/dashboard?tahun=${tahun}`);
			data = res.data;
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal memuat dashboard";
		}
	}

	onMount(load);

	$effect(() => {
		load();
	});

	const items = $derived(
		data?.detail_items.filter((item) => moduleFilter === "" || item.tipe.toLowerCase() === moduleFilter) ?? []
	);
	const totalJam = $derived(items.reduce((sum, item) => sum + item.jumlah_jam, 0));
</script>

{#if error}
	<p class="error">{error}</p>
{/if}

<div class="grid">
	<Tile>
		<h3 class="num">{data?.detail_capaian.diklat ?? 0}</h3>
		<p>Jumlah Jam Diklat</p>
	</Tile>
	<Tile>
		<h3 class="num">{data?.detail_capaian.ppm ?? 0}</h3>
		<p>Jumlah Jam PPM</p>
	</Tile>
	<Tile>
		<h3 class="num">
			{(data?.detail_capaian.seminar ?? 0) + (data?.detail_capaian.webinar ?? 0) + (data?.detail_capaian.lc ?? 0)}
		</h3>
		<p>Jumlah Jam Lain-Lain</p>
	</Tile>
</div>

{#if data?.kategori}
	<div class="alert {data.jumlah_capaian >= data.jumlah_minimal ? 'success' : 'warning'}">
		{#if data.jumlah_capaian >= data.jumlah_minimal}
			Selamat! Anda telah mencapai minimum jam pelatihan. {data.jumlah_capaian} JP dari {data.jumlah_minimal} JP minimal.
		{:else}
			Perhatian! Anda belum mencapai minimum jam pelatihan. {data.jumlah_capaian} JP dari {data.jumlah_minimal} JP minimal.
		{/if}
	</div>
{/if}

<div class="panel">
	<h3>Rekapitulasi Pegawai</h3>
	<StructuredList>
		<StructuredListHead>
			<StructuredListRow head>
				<StructuredListCell head>Triwulan I</StructuredListCell>
				<StructuredListCell head>Triwulan II</StructuredListCell>
				<StructuredListCell head>Triwulan III</StructuredListCell>
				<StructuredListCell head>Triwulan IV</StructuredListCell>
				<StructuredListCell head>Total JP</StructuredListCell>
			</StructuredListRow>
		</StructuredListHead>
		<StructuredListBody>
			<StructuredListRow>
				<StructuredListCell>{data?.rekapitulasi.triwulan_1 ?? 0}</StructuredListCell>
				<StructuredListCell>{data?.rekapitulasi.triwulan_2 ?? 0}</StructuredListCell>
				<StructuredListCell>{data?.rekapitulasi.triwulan_3 ?? 0}</StructuredListCell>
				<StructuredListCell>{data?.rekapitulasi.triwulan_4 ?? 0}</StructuredListCell>
				<StructuredListCell>
					{(data?.rekapitulasi.triwulan_1 ?? 0) +
						(data?.rekapitulasi.triwulan_2 ?? 0) +
						(data?.rekapitulasi.triwulan_3 ?? 0) +
						(data?.rekapitulasi.triwulan_4 ?? 0)}
				</StructuredListCell>
			</StructuredListRow>
		</StructuredListBody>
	</StructuredList>
</div>

<div class="panel">
	<h3>Detail Pegawai</h3>
	<div class="filters">
		<Select labelText="Tahun" bind:value={tahun}>
			{#each years as y (y)}
				<SelectItem value={y} text={String(y)} />
			{/each}
		</Select>
		<Select labelText="Modul" bind:value={moduleFilter}>
			<SelectItem value="" text="Semua" />
			<SelectItem value="diklat" text="Diklat" />
			<SelectItem value="ppm" text="PPM" />
			<SelectItem value="seminar" text="Seminar" />
			<SelectItem value="webinar" text="Webinar" />
			<SelectItem value="lc" text="LC" />
		</Select>
	</div>

	<table class="data-table">
		<thead>
			<tr>
				<th>No</th>
				<th>Tanggal</th>
				<th>Tipe</th>
				<th>Materi</th>
				<th>Jumlah Jam</th>
			</tr>
		</thead>
		<tbody>
			{#each items as item, i (item.uuid)}
				<tr>
					<td>{i + 1}</td>
					<td>{formatDate(item.tanggal)}</td>
					<td>{item.tipe}</td>
					<td>{item.materi}</td>
					<td>{item.jumlah_jam}</td>
				</tr>
			{/each}
		</tbody>
		<tfoot>
			<tr>
				<td colspan="4" class="right">Total Jam:</td>
				<td>{totalJam}</td>
			</tr>
		</tfoot>
	</table>
</div>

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
	.alert {
		padding: 1rem;
		margin-bottom: 1rem;
	}
	.success {
		background: var(--cds-support-success);
	}
	.warning {
		background: var(--cds-support-warning);
	}
	.panel {
		background: var(--cds-layer);
		padding: 1rem;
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
	.right {
		text-align: right;
	}
	.error {
		color: var(--cds-text-error);
		margin-bottom: 1rem;
	}
</style>
