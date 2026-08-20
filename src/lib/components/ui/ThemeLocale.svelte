<script lang="ts">
	import { Moon, Sun, Globe, ChevronDown } from 'lucide-svelte';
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
		<Globe
			size={14}
			class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-soft"
		/>
		<select
			class="btn-outline rounded w-auto! cursor-pointer appearance-none bg-none pl-8 pr-7 py-1.5 uppercase font-semibold"
			aria-label={t('langAria')}
			value={localeState.locale}
			onchange={(e) => {
				localeState.setLocale(e.currentTarget.value as 'en' | 'es');
			}}
		>
			<option value="en">EN</option>
			<option value="es">ES</option>
		</select>
		<ChevronDown
			size={16}
			class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-ink-soft"
		/>
	</div>
</div>