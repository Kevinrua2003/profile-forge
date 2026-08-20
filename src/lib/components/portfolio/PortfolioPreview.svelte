<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { buildPortfolioBody, buildPortfolioCss } from '$lib/generate/portfolioSite';
	import { t, localeState } from '$lib/i18n/locale.svelte';

	const hasContent = $derived(
		resumeState.resumeData.personalInfo.fullName.trim() !== '',
	);
</script>

{#if hasContent}
	<style>
		{@html buildPortfolioCss()}
	</style>
	<div class="portfolio-preview" id="portfolio-preview">
		{@html buildPortfolioBody(resumeState.resumeData, localeState.locale)}
	</div>
{:else}
	<div class="text-center text-foreground/60 py-20">
		<p class="font-semibold text-lg">{t('emptyPortfolioTitle')}</p>
		<p class="text-sm mt-2">{t('emptyPortfolioText')}</p>
	</div>
{/if}