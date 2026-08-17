<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';

	function handleLoadSample() {
		resumeState.openConfirm(
			'Loading the sample data template will overwrite and erase all your current input. Do you want to continue?',
			() => resumeState.loadSampleData(),
		);
	}

	function handleClear() {
		resumeState.openConfirm(
			'This action will clear all of your input data. Do you want to continue?',
			() => resumeState.resetResume(),
		);
	}
</script>

<div class="flex items-center gap-2">
	<button
		class="btn btn-outline"
		onclick={handleLoadSample}
	>
		Load Sample
	</button>

	<button
		class="btn btn-danger"
		onclick={handleClear}
	>
		Clear
	</button>
</div>