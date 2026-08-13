<script lang="ts">
	import ModuleTable from "$lib/components/ModuleTable.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>{moduleConfigs.materi_ppm.label}</h1>
<ModuleTable config={moduleConfigs.materi_ppm} moduleKey="materi-ppm" />
