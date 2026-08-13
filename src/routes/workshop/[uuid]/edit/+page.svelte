<script lang="ts">
	import { page } from "$app/state";
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Ubah {moduleConfigs.workshop.label}</h1>
<ModuleForm config={moduleConfigs.workshop} moduleKey="workshop" uuid={page.params.uuid} />
