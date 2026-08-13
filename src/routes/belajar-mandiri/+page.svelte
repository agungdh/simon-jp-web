<script lang="ts">
	import ModuleTable from "$lib/components/ModuleTable.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>{moduleConfigs.belajar_mandiri.label}</h1>
<ModuleTable config={moduleConfigs.belajar_mandiri} moduleKey="belajar-mandiri" />
