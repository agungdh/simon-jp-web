<script lang="ts">
	import { page } from "$app/state";
	import PegawaiForm from "$lib/components/PegawaiForm.svelte";
</script>

<h1>Ubah Pegawai</h1>
<PegawaiForm uuid={page.params.uuid} />
