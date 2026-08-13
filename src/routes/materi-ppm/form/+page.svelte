<script lang="ts">
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Tambah {moduleConfigs.materi_ppm.label}</h1>
<ModuleForm config={moduleConfigs.materi_ppm} moduleKey="materi-ppm" />
