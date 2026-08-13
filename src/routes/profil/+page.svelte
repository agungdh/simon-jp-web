<script lang="ts">
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import { apiFetch } from "$lib/api";
	import { auth } from "$lib/auth.svelte";
	import type { Bidang, PangkatGolongan, Pegawai } from "$lib/types";
	import { Button, Form, TextInput, Select, SelectItem, InlineLoading } from "carbon-components-svelte";

	const session = auth();
	let form = $state({
		nip: "",
		nama: "",
		bidang_uuid: "",
		pangkat_golongan_uuid: "",
		jabatan: "",
		peran: "",
		password: "",
	});
	let bidangs = $state<Bidang[]>([]);
	let pangkats = $state<PangkatGolongan[]>([]);
	let loading = $state(true);
	let saving = $state(false);
	let error = $state("");

	async function load() {
		const [refs, me] = await Promise.all([
			Promise.all([
				apiFetch<{ data: Bidang[] }>("/api/reference/bidangs"),
				apiFetch<{ data: PangkatGolongan[] }>("/api/reference/pangkat-golongans"),
			]),
			apiFetch<{ user: { profile: Pegawai } }>("/api/user"),
		]);
		bidangs = refs[0].data;
		pangkats = refs[1].data;
		const p = me.user.profile;
		form.nip = p.nip;
		form.nama = p.nama;
		form.jabatan = p.jabatan ?? "";
		form.peran = p.peran ?? "";
		form.bidang_uuid = p.bidang?.uuid ?? "";
		form.pangkat_golongan_uuid = p.pangkat_golongan?.uuid ?? "";
	}

	onMount(async () => {
		try {
			await load();
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal memuat profil";
		} finally {
			loading = false;
		}
	});

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		saving = true;
		error = "";
		try {
			await apiFetch("/api/profil", {
				method: "PUT",
				body: JSON.stringify({
					nip: form.nip,
					nama: form.nama,
					bidang_uuid: form.bidang_uuid,
					pangkat_golongan_uuid: form.pangkat_golongan_uuid || null,
					jabatan: form.jabatan || null,
					peran: form.peran || null,
					tipe: session.user?.profile?.tipe ?? "pegawai",
					status: session.user?.profile?.status ?? "aktif",
					password: form.password,
				}),
			});
			await session.hydrate();
			await goto("/dashboard");
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal menyimpan profil";
		} finally {
			saving = false;
		}
	}
</script>

<h1>Profil</h1>

{#if loading}
	<InlineLoading description="Memuat..." />
{:else}
	<Form on:submit={submit}>
		<div class="grid">
			<div><TextInput labelText="NIP" bind:value={form.nip} required /></div>
			<div><TextInput labelText="Nama" bind:value={form.nama} required /></div>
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
			<div><TextInput labelText="Password Baru (opsional)" type="password" bind:value={form.password} /></div>
		</div>

		{#if error}<p class="error">{error}</p>{/if}

		<div class="actions">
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
	.actions {
		display: flex;
		justify-content: flex-end;
		margin-top: 1rem;
	}
	.error {
		color: var(--cds-text-error);
	}
</style>
