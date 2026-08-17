<script lang="ts">
	import { Moon, Sun, ChevronDown } from 'lucide-svelte';
	import { resumeState } from '$lib/state/resume.svelte';
	import { localeState, t } from '$lib/i18n/locale.svelte';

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
		aria-label={isDark ? t('themeToggleLight') : t('themeToggleDark')}
		title={isDark ? t('themeToggleLight') : t('themeToggleDark')}
	>
		{#if isDark}
			<Sun size={16} />
		{:else}
			<Moon size={16} />
		{/if}
	</button>

	<div class="relative">
		<select
			class="form-input w-auto! cursor-pointer appearance-none bg-none px-2 pr-8"
			aria-label={t('langAria')}
			value={localeState.locale}
			onchange={(e) => {
				localeState.setLocale(e.currentTarget.value as 'en' | 'es');
				window.location.reload();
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