<script lang="ts">
	import { page } from "$app/state";
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Ubah {moduleConfigs.materi_ppm.label}</h1>
<ModuleForm config={moduleConfigs.materi_ppm} moduleKey="materi-ppm" uuid={page.params.uuid} />
