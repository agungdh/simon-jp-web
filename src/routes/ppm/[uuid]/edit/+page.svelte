<script lang="ts">
	import { page } from "$app/state";
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Ubah {moduleConfigs.ppm.label}</h1>
<ModuleForm config={moduleConfigs.ppm} moduleKey="ppm" uuid={page.params.uuid} />
