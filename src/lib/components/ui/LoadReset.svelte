<script lang="ts">
	import { Moon, Sun } from 'lucide-svelte';
	import { resumeState } from '$lib/state/resume.svelte';

	const THEME_KEY = 'cv-theme';
	let isDark = $state(
		typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
	);

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);
		localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
	}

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
		onclick={toggleTheme}
		aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
		title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
	>
		{#if isDark}
			<Sun size={16} />
		{:else}
			<Moon size={16} />
		{/if}
	</button>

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