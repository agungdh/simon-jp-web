<script lang="ts">
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import { Button, Form, TextInput, NumberInput, Select, SelectItem, FileUploader, InlineLoading } from "carbon-components-svelte";
	import { apiFetch, uploadFile } from "$lib/api";
	import { auth } from "$lib/auth.svelte";
	import type { ModuleConfig } from "$lib/modules";
	import type { PageResponse } from "$lib/types";

	let { config, moduleKey, uuid = null }: { config: ModuleConfig; moduleKey: string; uuid?: string | null } = $props();

	const session = auth();
	let values = $state<Record<string, unknown>>({});
	let loading = $state(false);
	let saving = $state(false);
	let error = $state("");
	let pegawaiOptions = $state<{ value: string; text: string }[]>([]);
	let jenisOptions = $state<{ value: string; text: string }[]>([]);
	let files = $state<File[]>([]);

	async function loadRefs() {
		const needsPegawai = config.fields.some((f) => f.name === "pegawai_uuid");
		const needsJenis = config.fields.some((f) => f.name === "jenis_pelatihan_uuid");
		if (needsPegawai && session.isAdmin) {
			const res = await apiFetch<PageResponse<{ uuid: string; nip: string; nama: string }>>("/api/reference/pegawai");
			pegawaiOptions = res.data.map((p) => ({ value: p.uuid, text: `${p.nama} - ${p.nip}` }));
		}
		if (needsJenis) {
			const res = await apiFetch<{ data: { uuid: string; jenis_pelatihan: string }[] }>("/api/reference/jenis-pelatihans");
			jenisOptions = res.data.map((j) => ({ value: j.uuid, text: j.jenis_pelatihan }));
		}
	}

	async function loadExisting() {
		if (!uuid) return;
		try {
			const res = await apiFetch<{ data: Record<string, unknown> }>(`${config.endpoint}/${uuid}`);
			const data = res.data;
			for (const field of config.fields) {
				if (field.type === "select") {
					const related = field.name === "pegawai_uuid" ? "pegawai" : field.name === "jenis_pelatihan_uuid" ? "jenis_pelatihan" : null;
					if (related && data[related]) values[field.name] = (data[related] as { uuid: string }).uuid;
				} else {
					values[field.name] = data[field.name];
				}
			}
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal memuat data";
		}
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
			const payload: Record<string, unknown> = { ...values };

			if (config.hasFile && files.length > 0) {
				const up = await uploadFile(moduleKey, files[0]);
				payload.filename = up.filename;
				payload.upload_uuid = up.uuid;
			}

			if (uuid) {
				await apiFetch(`${config.endpoint}/${uuid}`, { method: "PUT", body: JSON.stringify(payload) });
			} else {
				await apiFetch(config.endpoint, { method: "POST", body: JSON.stringify(payload) });
			}
			await goto(`/${moduleKey}`);
		} catch (err) {
			error = err instanceof Error ? err.message : "Gagal menyimpan data";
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
			{#each config.fields as field (field.name)}
				<div class:full={!field.half} class:half={field.half}>
					{#if field.type === "select"}
						<Select labelText={field.label} bind:value={values[field.name] as string}>
							<SelectItem value="" text={`-- ${field.label} --`} />
							{#if field.name === "pegawai_uuid"}
								{#each pegawaiOptions as opt (opt.value)}
									<SelectItem value={opt.value} text={opt.text} />
								{/each}
							{:else if field.name === "jenis_pelatihan_uuid"}
								{#each jenisOptions as opt (opt.value)}
									<SelectItem value={opt.value} text={opt.text} />
								{/each}
							{/if}
						</Select>
					{:else if field.type === "number"}
						<NumberInput
							value={Number(values[field.name] ?? 0)}
							on:input={(e) => (values[field.name] = (e.currentTarget as HTMLInputElement).value)}
						>
							<svelte:fragment slot="labelChildren">{field.label}</svelte:fragment>
						</NumberInput>
					{:else if field.type === "date"}
						<TextInput
							labelText={field.label}
							type="date"
							bind:value={values[field.name] as string}
							required={field.required}
						/>
					{:else if field.type === "file"}
						<FileUploader
							labelTitle={field.label}
							labelDescription="Pilih berkas"
							files={[...files]}
							on:add={(e) => (files = [...e.detail])}
						/>
					{:else}
						<TextInput
							labelText={field.label}
							bind:value={values[field.name] as string}
							required={field.required}
						/>
					{/if}
				</div>
			{/each}
		</div>

		{#if error}
			<p class="error">{error}</p>
		{/if}

		<div class="actions">
			<Button kind="secondary" href={`/${moduleKey}`}>Kembali</Button>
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
	.full {
		grid-column: span 2;
	}
	@media (max-width: 42rem) {
		.grid {
			grid-template-columns: 1fr;
		}
		.full {
			grid-column: span 1;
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
		margin: 0.5rem 0;
	}
</style>
