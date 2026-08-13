<script lang="ts">
	import ModuleTable from "$lib/components/ModuleTable.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>{moduleConfigs.ppm.label}</h1>
<ModuleTable config={moduleConfigs.ppm} moduleKey="ppm" />
