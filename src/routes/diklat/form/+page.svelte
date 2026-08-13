<script lang="ts">
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Tambah {moduleConfigs.diklat.label}</h1>
<ModuleForm config={moduleConfigs.diklat} moduleKey="diklat" />
