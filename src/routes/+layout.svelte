<script lang="ts">
	import '@fontsource/poppins/400.css';
	import '@fontsource/poppins/500.css';
	import '@fontsource/poppins/600.css';
	import '@fontsource/poppins/700.css';
	import './layout.css';

	import { FileIcon, SlidersHorizontal } from 'lucide-svelte';

	import Modal from '$lib/components/ui/Modal.svelte';
	import ThemeLocale from '$lib/components/ui/ThemeLocale.svelte';
	import { resumeState } from '$lib/state/resume.svelte';
	import { localeState, t } from '$lib/i18n/locale.svelte';

	let { children } = $props();

	let isSettingsOpen = $state(false);
	let settingsRef = $state<HTMLDivElement | undefined>();

	$effect(() => {
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('cv-builder-data', JSON.stringify(resumeState.resumeData));
		}
	});

	$effect(() => {
		const { lang } = document.documentElement;
		if (lang !== localeState.locale) document.documentElement.lang = localeState.locale;
	});

	function handleClickOutside(event: MouseEvent) {
		if (settingsRef && !settingsRef.contains(event.target as Node)) {
			isSettingsOpen = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') isSettingsOpen = false;
	}
</script>

<svelte:window onmousedown={handleClickOutside} onkeydown={handleKeydown} />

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
	<meta property="og:type" content="website" />
	<meta property="og:locale" content={localeState.locale === 'es' ? 'es_ES' : 'en_US'} />
	<meta property="og:image" content="/favicon.svg" />
	<meta name="theme-color" content="#0b0f14" />
	<meta name="theme-color" media="(prefers-color-scheme: light)" content="#eef1f4" />
</svelte:head>

<div style="--font-poppins: 'Poppins', sans-serif" class="font-sans">
	<main class="h-full bg-canvas">
		<div class="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
			<div class="flex items-center gap-3">
				<div class="flex items-center gap-2">
					<FileIcon size={18} class="text-teal" />
					<h1 class="text-base md:text-xl font-semibold tracking-tight text-ink leading-none">
						{t('appName')}
					</h1>
				</div>
			</div>
			<div class="flex items-center gap-3">
				<div class="hidden md:block">
					<ThemeLocale />
				</div>

				<div bind:this={settingsRef} class="relative md:hidden">
					<button
						class="btn btn-outline px-2.5"
						onclick={() => (isSettingsOpen = !isSettingsOpen)}
						aria-label={t('settingsAria')}
						aria-expanded={isSettingsOpen}
					>
						<SlidersHorizontal size={16} />
					</button>

					{#if isSettingsOpen}
						<div class="absolute right-0 top-full mt-2 z-[60] rounded-xl bg-paper border border-line shadow-lg p-2">
							<ThemeLocale />
						</div>
					{/if}
				</div>
			</div>
		</div>
		<h2 class="text-sm md:text-base text-ink-soft max-w-7xl mx-auto px-4 pb-6 font-normal leading-relaxed tracking-normal">
			{t('metaDescription')}
		</h2>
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