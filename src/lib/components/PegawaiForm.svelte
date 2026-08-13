<script lang="ts">
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import { apiFetch } from "$lib/api";
	import type { Pegawai, Bidang, PangkatGolongan } from "$lib/types";
	import { Button, Form, TextInput, Select, SelectItem, InlineLoading } from "carbon-components-svelte";

	let { uuid = null }: { uuid?: string | null } = $props();
	let form = $state({
		nip: "",
		nama: "",
		tipe: "pegawai",
		status: "aktif",
		bidang_uuid: "",
		pangkat_golongan_uuid: "",
		jabatan: "",
		peran: "",
		kategori_kebutuhan_jam_pelatihan: "",
		kategori_jabatan: "",
		password: "",
	});
	let bidangs = $state<Bidang[]>([]);
	let pangkats = $state<PangkatGolongan[]>([]);
	let loading = $state(false);
	let saving = $state(false);
	let error = $state("");

	async function loadRefs() {
		const [b, p] = await Promise.all([
			apiFetch<{ data: Bidang[] }>("/api/reference/bidangs"),
			apiFetch<{ data: PangkatGolongan[] }>("/api/reference/pangkat-golongans"),
		]);
		bidangs = b.data;
		pangkats = p.data;
	}

	async function loadExisting() {
		if (!uuid) return;
		const res = await apiFetch<{ data: Pegawai }>(`/api/pegawai/${uuid}`);
		const d = res.data;
		form.nip = d.nip;
		form.nama = d.nama;
		form.tipe = d.tipe;
		form.status = d.status;
		form.bidang_uuid = d.bidang?.uuid ?? "";
		form.pangkat_golongan_uuid = d.pangkat_golongan?.uuid ?? "";
		form.jabatan = d.jabatan ?? "";
		form.peran = d.peran ?? "";
		form.kategori_kebutuhan_jam_pelatihan = d.kategori_kebutuhan_jam_pelatihan ?? "";
		form.kategori_jabatan = d.kategori_jabatan ?? "";
	}

	onMount(async () => {
		loading = true;
		try {
			await loadRefs();
			await loadExisting();
		} finally {
			loading = false;
		}
	});

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		saving = true;
		error = "";
		try {
			const payload = {
				...form,
				pangkat_golongan_uuid: form.pangkat_golongan_uuid || null,
				jabatan: form.jabatan || null,
				peran: form.peran || null,
				kategori_kebutuhan_jam_pelatihan: form.kategori_kebutuhan_jam_pelatihan || null,
				kategori_jabatan: form.kategori_jabatan || null,
			};
			if (uuid) {
				await apiFetch(`/api/pegawai/${uuid}`, { method: "PUT", body: JSON.stringify(payload) });
			} else {
				await apiFetch("/api/pegawai", { method: "POST", body: JSON.stringify(payload) });
			}
			await goto("/pegawai");
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal menyimpan";
		} finally {
			saving = false;
		}
	}
</script>

{#if loading}
	<InlineLoading description="Memuat..." />
{:else}
	<Form on:submit={submit}>
		<div class="grid">
			<div><TextInput labelText="NIP" bind:value={form.nip} required /></div>
			<div><TextInput labelText="Nama" bind:value={form.nama} required /></div>
			<div>
				<Select labelText="Tipe" bind:value={form.tipe}>
					<SelectItem value="pegawai" text="Pegawai" />
					<SelectItem value="admin" text="Admin" />
				</Select>
			</div>
			<div>
				<Select labelText="Status" bind:value={form.status}>
					<SelectItem value="aktif" text="Aktif" />
					<SelectItem value="non aktif" text="Non Aktif" />
				</Select>
			</div>
			<div>
				<Select labelText="Bidang" bind:value={form.bidang_uuid} required>
					<SelectItem value="" text="-- Bidang --" />
					{#each bidangs as b (b.uuid)}
						<SelectItem value={b.uuid} text={b.bidang} />
					{/each}
				</Select>
			</div>
			<div>
				<Select labelText="Pangkat Golongan" bind:value={form.pangkat_golongan_uuid}>
					<SelectItem value="" text="-- Pilih --" />
					{#each pangkats as p (p.uuid)}
						<SelectItem value={p.uuid} text={`${p.pangkat} (${p.golongan}/${p.ruang})`} />
					{/each}
				</Select>
			</div>
			<div><TextInput labelText="Jabatan" bind:value={form.jabatan} /></div>
			<div><TextInput labelText="Peran" bind:value={form.peran} /></div>
			<div>
				<Select labelText="Kategori Kebutuhan JP" bind:value={form.kategori_kebutuhan_jam_pelatihan}>
					<SelectItem value="" text="-- Pilih --" />
					<SelectItem value="admin" text="Admin (20 Jam)" />
					<SelectItem value="pejabat" text="Pejabat (40 Jam)" />
					<SelectItem value="auditor" text="Auditor (40 Jam)" />
				</Select>
			</div>
			<div>
				<Select labelText="Kategori Jabatan" bind:value={form.kategori_jabatan}>
					<SelectItem value="" text="-- Pilih --" />
					<SelectItem value="struktural" text="Struktural" />
					<SelectItem value="fungsional auditor" text="Fungsional Auditor" />
					<SelectItem value="fungsional tertentu" text="Fungsional Tertentu" />
				</Select>
			</div>
			<div><TextInput labelText="Password" type="password" bind:value={form.password} /></div>
		</div>

		{#if error}<p class="error">{error}</p>{/if}

		<div class="actions">
			<Button kind="secondary" href="/pegawai">Kembali</Button>
			<Button type="submit" kind="primary" disabled={saving}>
				{#if saving}<InlineLoading description="Menyimpan..." />{:else}Simpan{/if}
			</Button>
		</div>
	</Form>
{/if}

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1rem;
	}
	@media (max-width: 42rem) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
	.actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	.error {
		color: var(--cds-text-error);
	}
</style>
