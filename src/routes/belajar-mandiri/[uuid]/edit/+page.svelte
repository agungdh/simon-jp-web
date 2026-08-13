<script lang="ts">
	import { page } from "$app/state";
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Ubah {moduleConfigs.belajar_mandiri.label}</h1>
<ModuleForm config={moduleConfigs.belajar_mandiri} moduleKey="belajar-mandiri" uuid={page.params.uuid} />
