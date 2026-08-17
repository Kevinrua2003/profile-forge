<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { exportToPdf } from '$lib/export/exportPdf';
	import { exportToDocx } from '$lib/export/exportDocx';
	import { buildReadmeMarkdown } from '$lib/generate/readmeMarkdown';
	import { downloadPortfolioZip } from '$lib/generate/portfolioProject';
	import { saveBlob } from '$lib/export/download';
	import { t } from '$lib/i18n/locale.svelte';
	import { Plus, Minus } from 'lucide-svelte';
	import TabsIndicator from './TabsIndicator.svelte';
	import ResumePreview from './resume/ResumePreview.svelte';
	import ReadmePreview from './readme/ReadmePreview.svelte';
	import PortfolioPreview from './portfolio/PortfolioPreview.svelte';
	import CircularLoader from './ui/CircularLoader.svelte';
	import PersonalInfoForm from './forms/PersonalInfoForm.svelte';
	import EducationForm from './forms/EducationForm.svelte';
	import ExperienceForm from './forms/ExperienceForm.svelte';
	import ProjectsForm from './forms/ProjectsForm.svelte';
	import SkillsForm from './forms/SkillsForm.svelte';
	import AwardsForm from './forms/AwardsForm.svelte';

	const tabs = $derived([
		{ id: 1, name: t('tabPersonalName'), shortName: t('tabPersonalShort') },
		{ id: 2, name: t('tabEducationName'), shortName: t('tabEducationShort') },
		{ id: 3, name: t('tabExperienceName'), shortName: t('tabExperienceShort') },
		{ id: 4, name: t('tabProjectsName'), shortName: t('tabProjectsShort') },
		{ id: 5, name: t('tabSkillsName'), shortName: t('tabSkillsShort') },
		{ id: 6, name: t('tabAwardsName'), shortName: t('tabAwardsShort') },
	]);

	const resourceTypes = $derived([
		{ id: 'cv', label: t('resourceCv') },
		{ id: 'readme', label: t('resourceReadme') },
		{ id: 'portfolio', label: t('resourcePortfolio') },
	]);

	type ResourceType = (typeof resourceTypes)[number]['id'];

	let currentTab = $state(1);
	let previewScale = $state(0.6);
	let currentResource: ResourceType = $state('cv');
	let isExporting = $state({ pdf: false, docx: false, readme: false, portfolio: false });

	const formattedName = $derived(
		(resumeState.resumeData.personalInfo.fullName || 'resume')
			.trim()
			.toLowerCase()
			.replace(/\b\w/g, (char) => char.toUpperCase())
			.replace(/\s+/g, '_')
			.replace(/[^a-zA-Z0-9_]/g, ''),
	);

	const activeTabName = $derived(tabs.find((s) => s.id === currentTab)?.name);

	const readiness = $derived.by(() => {
		const { personalInfo, education, experience, projects, skills, awards } =
			resumeState.resumeData;
		const checks = [
			personalInfo.fullName.trim() !== '',
			education.some((e) => e.institution.trim() || e.degree.trim()),
			experience.some((e) => e.company.trim() || e.position.trim()),
			projects.some((p) => p.name.trim()),
			skills.some((s) => s.category.trim() || s.items.trim()),
			awards.some((a) => a.title.trim()),
		];
		return checks.filter(Boolean).length;
	});

	function handleNext() {
		if (currentTab < tabs.length) currentTab += 1;
	}

	function handlePrevious() {
		if (currentTab > 1) currentTab -= 1;
	}

	function handleExportPdf() {
		isExporting.pdf = true;
		exportToPdf('resume-preview', `${formattedName}_Resume.pdf`)
			.catch((error) => {
				console.error('Error exporting PDF:', error);
			})
			.finally(() => {
				isExporting.pdf = false;
			});
	}

	function handleExportDocx() {
		isExporting.docx = true;
		exportToDocx(resumeState.resumeData, `${formattedName}_Resume.docx`)
			.catch((error) => {
				console.error('Error exporting DOCX:', error);
			})
			.finally(() => {
				isExporting.docx = false;
			});
	}

	function handleExportReadme() {
		isExporting.readme = true;
		const markdown = buildReadmeMarkdown(resumeState.resumeData);
		saveBlob(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }), `${formattedName}_README.md`);
		isExporting.readme = false;
	}

	function handleExportPortfolio() {
		isExporting.portfolio = true;
		downloadPortfolioZip(resumeState.resumeData, `${formattedName}_portfolio.zip`)
			.catch((error) => {
				console.error('Error exporting portfolio:', error);
			})
			.finally(() => {
				isExporting.portfolio = false;
			});
	}

	function handleDownload() {
		if (currentResource === 'readme') return handleExportReadme();
		if (currentResource === 'portfolio') return handleExportPortfolio();
	}
</script>

<div class="max-w-7xl mx-auto px-4 py-6">
	<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
		<div class="no-print md:border border-line rounded-xl bg-paper shadow-sm">
			<TabsIndicator
				tabs={tabs}
				currentTab={currentTab}
				onTabClick={(tab) => (currentTab = tab)}
			/>

			<div class="mt-5 md:px-6">
				<div class="m-3">
					<div class="h-1.5 rounded-full bg-mist overflow-hidden">
						<div
							class="h-full rounded-full bg-teal transition-all"
							style:width={`${(readiness / 6) * 100}%`}
						></div>
					</div>
					<p class="mt-1.5 text-xs text-ink-faint {readiness === 6 ? 'text-teal' : ''}">
						{readiness === 6 ? t('readyToExport') : t('sectionsReady', { n: readiness })}
					</p>
				</div>

				<h2 class="text-lg font-semibold m-2">{activeTabName}</h2>

				<div class="m-2">
					{#if currentTab === 1}
						<PersonalInfoForm />
					{:else if currentTab === 2}
						<EducationForm />
					{:else if currentTab === 3}
						<ExperienceForm />
					{:else if currentTab === 4}
						<ProjectsForm />
					{:else if currentTab === 5}
						<SkillsForm />
					{:else if currentTab === 6}
						<AwardsForm />
					{/if}
				</div>
			</div>

			<div class={`flex m-2 md:px-6 pb-2 ${currentTab === 1 ? 'justify-end' : 'justify-between'}`}>
				{#if currentTab !== 1}
					<button
						class="btn btn-outline"
						onclick={handlePrevious}
						disabled={currentTab === 1}
					>
						{t('previous')}
					</button>
				{/if}

				{#if currentTab !== tabs.length}
					<button
						class="btn btn-primary"
						onclick={handleNext}
						disabled={currentTab === tabs.length}
					>
						{t('next')}
					</button>
				{/if}
			</div>
		</div>

		<div class="no-print">
			<div class="sticky top-26">
				<div class="flex items-center justify-between mb-4">
					<h3 class="font-bold text-ink-soft text-xl">{t('previewTitle')}</h3>
					<div class="flex items-center gap-4">
						<div class="flex items-center gap-2">
							<button
								onclick={() => (previewScale = Math.max(0.3, previewScale - 0.1))}
								class="icon-btn border border-line"
								aria-label={t('zoomOut')}
							>
								<Minus size={16} />
							</button>
							<span class="text-sm tabular-nums font-medium text-ink-soft w-12 text-center">
								{Math.round(previewScale * 100)}%
							</span>
							<button
								onclick={() => (previewScale = Math.min(1, previewScale + 0.1))}
								class="icon-btn border border-line"
								aria-label={t('zoomIn')}
							>
								<Plus size={16} />
							</button>
						</div>
					</div>
				</div>

				<div class="flex gap-2 mb-4 bg-mist p-1 rounded-lg" role="tablist" aria-label={t('resourceType')}>
					{#each resourceTypes as type (type.id)}
						<button
							role="tab"
							aria-selected={currentResource === type.id}
							onclick={() => (currentResource = type.id)}
							class={`flex-1 rounded-md px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${currentResource === type.id ? 'bg-paper shadow-sm text-ink' : 'text-ink-faint hover:text-ink'}`}
						>
							{type.label}
						</button>
					{/each}
				</div>

				<div class="border border-line bg-mist overflow-y-auto overflow-x-clip rounded-lg max-h-[calc(100vh-370px)] md:max-h-[calc(100vh-280px)]">
					<div style={`transform: scale(${previewScale}); transform-origin: top left; width: ${100 / previewScale}%`}>
						{#if currentResource === 'cv'}
							<ResumePreview />
						{:else if currentResource === 'readme'}
							<ReadmePreview />
						{:else if currentResource === 'portfolio'}
							<PortfolioPreview />
						{/if}
					</div>
				</div>

				<div class="flex flex-col md:flex-row gap-3 mt-4">
					{#if currentResource === 'cv'}
						<button
							class="btn btn-primary flex-1"
							onclick={handleExportPdf}
							disabled={isExporting.pdf || isExporting.docx}
						>
							{#if isExporting.pdf}
								<span class="flex justify-center items-center gap-1.5 w-full">
									<span class="text-navy-foreground">
										<CircularLoader size={16} />
									</span>
									{t('exporting')}
								</span>
							{:else}
								{t('downloadPdf')}
							{/if}
						</button>

						<button
							class="btn btn-outline flex-1"
							onclick={handleExportDocx}
							disabled={isExporting.docx || isExporting.pdf}
						>
							{#if isExporting.docx}
								<span class="flex justify-center items-center gap-1.5 w-full">
									<span class="text-navy-foreground">
										<CircularLoader size={16} />
									</span>
									{t('exporting')}
								</span>
							{:else}
								{t('downloadDocx')}
							{/if}
						</button>
					{:else}
						<button
							class="btn btn-primary flex-1"
							onclick={handleDownload}
							disabled={isExporting.readme || isExporting.portfolio}
						>
							{#if isExporting.readme || isExporting.portfolio}
								<span class="flex justify-center items-center gap-1.5 w-full">
									<span class="text-navy-foreground">
										<CircularLoader size={16} />
									</span>
									{t('exporting')}
								</span>
							{:else}
								{currentResource === 'readme' ? t('downloadReadme') : t('downloadPortfolio')}
							{/if}
						</button>
					{/if}
				</div>
			</div>
		</div>
	</div>
</div>