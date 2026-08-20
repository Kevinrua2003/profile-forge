<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { buildPortfolioHtml } from '$lib/generate/portfolioSite';
	import { t, localeState } from '$lib/i18n/locale.svelte';

	const hasContent = $derived(
		resumeState.resumeData.personalInfo.fullName.trim() !== '',
	);

	const srcdoc = $derived(buildPortfolioHtml(resumeState.resumeData, localeState.locale));
</script>

{#if hasContent}
	<div class="portfolio-preview" id="portfolio-preview">
		<iframe
			class="block w-full h-[1200px] bg-white"
			title="Portfolio preview"
			srcDoc={srcdoc}
		></iframe>
	</div>
{:else}
	<div class="text-center text-foreground/60 py-20">
		<p class="font-semibold text-lg">{t('emptyPortfolioTitle')}</p>
		<p class="text-sm mt-2">{t('emptyPortfolioText')}</p>
	</div>
{/if}