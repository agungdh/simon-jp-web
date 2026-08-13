<script lang="ts">
	import { page } from "$app/state";
	import ModuleForm from "$lib/components/ModuleForm.svelte";
	import { moduleConfigs } from "$lib/modules";
</script>

<h1>Ubah {moduleConfigs.mentoring.label}</h1>
<ModuleForm config={moduleConfigs.mentoring} moduleKey="mentoring" uuid={page.params.uuid} />
