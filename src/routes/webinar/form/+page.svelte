<script lang="ts">
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Tambah {moduleConfigs.webinar.label}</h1>
<ModuleForm config={moduleConfigs.webinar} moduleKey="webinar" />
