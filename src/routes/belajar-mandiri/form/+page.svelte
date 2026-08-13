<script lang="ts">
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Tambah {moduleConfigs.belajar_mandiri.label}</h1>
<ModuleForm config={moduleConfigs.belajar_mandiri} moduleKey="belajar-mandiri" />
