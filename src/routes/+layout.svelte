<script lang="ts">
	import '@fontsource/poppins/400.css';
	import '@fontsource/poppins/500.css';
	import '@fontsource/poppins/600.css';
	import '@fontsource/poppins/700.css';
	import './layout.css';

	import { FileText } from 'lucide-svelte';

	import Modal from '$lib/components/ui/Modal.svelte';
	import LoadReset from '$lib/components/ui/LoadReset.svelte';
	import { resumeState } from '$lib/state/resume.svelte';

	let { children } = $props();

	$effect(() => {
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('cv-builder-data', JSON.stringify(resumeState.resumeData));
		}
	});
</script>

<svelte:head>
	<title>CV Builder</title>
	<meta
		name="description"
		content="Create a professional resume quickly and easily with the CV Builder."
	/>
	<meta property="og:title" content="CV Builder" />
	<meta
		property="og:description"
		content="Create a professional resume quickly and easily with the CV Builder."
	/>
</svelte:head>

<div style="--font-poppins: 'Poppins', sans-serif" class="font-sans">
	<header
		class="sticky w-full bg-paper/90 backdrop-blur supports-backdrop-filter:bg-paper/60 border-b border-line no-print"
	>
		<div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
			<div class="flex items-center gap-3">
				<div class="flex items-center justify-center size-10 rounded-lg bg-seafoam">
					<FileText size={20} class="text-teal" />
				</div>
				<div class="space-y-0.5">
					<h1 class="text-lg md:text-2xl font-semibold tracking-tight text-ink leading-none">
						CV Builder
					</h1>
				</div>
			</div>

			<div class="hidden md:block">
				<LoadReset />
			</div>
		</div>
	</header>

	<main class="h-full bg-canvas">
		<div class="flex md:hidden px-4 pt-6 justify-end">
			<LoadReset />
		</div>

		{@render children()}
	</main>

	{#if resumeState.isModalOpen}
		<Modal
			isOpen={resumeState.isModalOpen}
			message={resumeState.modalMessage}
			onConfirm={() => {
				resumeState.modalOnConfirm?.();
				resumeState.closeModal();
			}}
			onClose={() => resumeState.closeModal()}
		/>
	{/if}
</div>