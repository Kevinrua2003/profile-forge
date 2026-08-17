<script lang="ts">
	import '@fontsource/poppins/400.css';
	import '@fontsource/poppins/500.css';
	import '@fontsource/poppins/600.css';
	import '@fontsource/poppins/700.css';
	import './layout.css';

	import { Layers } from 'lucide-svelte';

	import Modal from '$lib/components/ui/Modal.svelte';
	import LoadReset from '$lib/components/ui/LoadReset.svelte';
	import { resumeState } from '$lib/state/resume.svelte';
	import { localeState, t } from '$lib/i18n/locale.svelte';

	let { children } = $props();

	$effect(() => {
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('cv-builder-data', JSON.stringify(resumeState.resumeData));
		}
	});

	$effect(() => {
		const { lang } = document.documentElement;
		if (lang !== localeState.locale) document.documentElement.lang = localeState.locale;
	});
</script>

<svelte:head>
	<title>{t('metaTitle')}</title>
	<meta
		name="description"
		content={t('metaDescription')}
	/>
	<meta property="og:title" content={t('metaTitle')} />
	<meta
		property="og:description"
		content={t('metaDescription')}
	/>
</svelte:head>

<div style="--font-poppins: 'Poppins', sans-serif" class="font-sans">
	<header
		class="sticky w-full bg-paper/90 backdrop-blur supports-backdrop-filter:bg-paper/60 border-b border-line no-print"
	>
		<div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
			<div class="flex items-center gap-3">
				<div class="flex items-center justify-center size-10 rounded-lg bg-seafoam">
					<Layers size={20} class="text-teal" />
				</div>
				<div class="space-y-0.5">
					<h1 class="text-lg md:text-2xl font-semibold tracking-tight text-ink leading-none">
						{t('appName')}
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