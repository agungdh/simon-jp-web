<script lang="ts">
	import ModuleTable from "$lib/components/ModuleTable.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>{moduleConfigs.diklat.label}</h1>
<ModuleTable config={moduleConfigs.diklat} moduleKey="diklat" />
