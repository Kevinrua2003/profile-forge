<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { buildReadmeMarkdown } from '$lib/generate/readmeMarkdown';
	import { renderMarkdown } from '$lib/generate/renderMarkdown';
	import { t } from '$lib/i18n/locale.svelte';

	const markdown = $derived(buildReadmeMarkdown(resumeState.resumeData));
	const hasContent = $derived(
		resumeState.resumeData.personalInfo.fullName.trim() !== '' ||
			resumeState.resumeData.projects.length > 0,
	);
</script>

{#if hasContent}
	<div class="prose prose-sm max-w-none bg-white readme-preview px-6 py-8">
		{@html renderMarkdown(markdown)}
	</div>
{:else}
	<div class="text-center text-foreground/60 py-20">
		<p class="font-semibold text-lg">{t('emptyReadmeTitle')}</p>
		<p class="text-sm mt-2">{t('emptyReadmeText')}</p>
	</div>
{/if}