<script lang="ts">
	import { Moon, Sun, ChevronDown } from 'lucide-svelte';
	import { resumeState } from '$lib/state/resume.svelte';
	import { localeState, t } from '$lib/i18n/locale.svelte';

	const THEME_KEY = 'cv-theme';
	let isLight = $state(
		typeof document !== 'undefined' && document.documentElement.classList.contains('light'),
	);

	function toggleTheme() {
		isLight = !isLight;
		document.documentElement.classList.toggle('light', isLight);
		localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
	}

	function handleLoadSample() {
		resumeState.openConfirm(t('loadSampleConfirm'), () => resumeState.loadSampleData());
	}

	function handleClear() {
		resumeState.openConfirm(t('clearConfirm'), () => resumeState.resetResume());
	}
</script>

<div class="flex items-center gap-2">
	<button
		class="btn btn-outline"
		onclick={toggleTheme}
		aria-label={isLight ? t('themeToggleDark') : t('themeToggleLight')}
		title={isLight ? t('themeToggleDark') : t('themeToggleLight')}
	>
		{#if isLight}
			<Moon size={16} />
		{:else}
			<Sun size={16} />
		{/if}
	</button>

	<div class="relative">
		<select
			class="btn-outline rounded w-auto! cursor-pointer appearance-none bg-none px-2 pr-8"
			aria-label={t('langAria')}
			value={localeState.locale}
			onchange={(e) => {
				localeState.setLocale(e.currentTarget.value as 'en' | 'es');
				}}
		>
			<option value="en">{t('langEnglish')}</option>
			<option value="es">{t('langSpanish')}</option>
		</select>
		<ChevronDown
			size={16}
			class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-soft"
		/>
	</div>

	<button
		class="btn btn-outline px-2"
		onclick={handleLoadSample}
	>
		{t('loadSample')}
	</button>

	<button
		class="btn btn-danger px-2"
		onclick={handleClear}
	>
		{t('clear')}
	</button>
</div>