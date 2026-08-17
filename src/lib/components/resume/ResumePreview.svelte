<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { formatDateRange } from '$lib/utils/formatDate';
	import { t } from '$lib/i18n/locale.svelte';

	const { personalInfo, education, experience, activities, skills, awards } = $derived(
		resumeState.resumeData,
	);

	const hasContent = $derived(
		Boolean(personalInfo.fullName) ||
			education.length > 0 ||
			experience.length > 0 ||
			activities.length > 0 ||
			skills.length > 0 ||
			awards.length > 0,
	);
</script>

<div class="resume-page" id="resume-preview">
	{#if personalInfo.fullName}
		<div class="font-bold uppercase text-center mb-1 tracking-wider text-lg">
			{personalInfo.fullName}
		</div>
	{/if}

	{#if personalInfo.email || personalInfo.phone || personalInfo.address}
		<div class="text-center mb-4 text-[10pt]">
			{[
				personalInfo.address,
				personalInfo.phone,
				personalInfo.email,
				personalInfo.linkedin,
				personalInfo.portfolio,
				personalInfo.github,
			]
				.filter(Boolean)
				.join(' | ')}
		</div>
	{/if}

	{#if education.length > 0}
		<section id="section-education">
			<h2 class="resume-section-title">{t('sectionEducation')}</h2>
			{#each education as edu (edu.id)}
				<div class="resume-entry">
					<div class="resume-entry-header">
						<span class="resume-entry-title">{edu.institution}</span>
						<span class="resume-entry-date">{edu.location}</span>
					</div>
					<div class="resume-entry-header">
						<span class="resume-entry-subtitle">
							{edu.degree}
							{#if edu.field}{t('fieldIn')}{edu.field}{/if}
						</span>
						<span class="resume-entry-date">{formatDateRange(edu.startDate, edu.endDate, edu.current)}</span>
					</div>
					{#if edu.gpa}<div>{t('gpaLabel')}{edu.gpa}</div>{/if}
					{#if edu.honors}<div>{edu.honors}</div>{/if}
					{#if edu.relevantCoursework}<div>{t('courseworkLabel')}{edu.relevantCoursework}</div>{/if}
					{#if edu.bullets && edu.bullets.length > 0}
						<ul class="resume-bullets">
							{#each edu.bullets as bullet (bullet.id)}
								{#if bullet.value}<li>{bullet.value}</li>{/if}
							{/each}
						</ul>
					{/if}
				</div>
			{/each}
		</section>
	{/if}

	{#if experience.length > 0}
		<section id="section-experience">
			<h2 class="resume-section-title">{t('sectionExperience')}</h2>
			{#each experience as exp (exp.id)}
				<div class="resume-entry">
					<div class="resume-entry-header">
						<span class="resume-entry-title">{exp.company}</span>
						<span class="resume-entry-date">{exp.location}</span>
					</div>
					<div class="resume-entry-header">
						<span class="resume-entry-subtitle">{exp.position}</span>
						<span class="resume-entry-date">{formatDateRange(exp.startDate, exp.endDate, exp.current)}</span>
					</div>
					{#if exp.bullets && exp.bullets.length > 0}
						<ul class="resume-bullets">
							{#each exp.bullets as bullet (bullet.id)}
								{#if bullet.value}<li>{bullet.value}</li>{/if}
							{/each}
						</ul>
					{/if}
				</div>
			{/each}
		</section>
	{/if}

	{#if activities.length > 0}
		<section id="section-activities">
			<h2 class="resume-section-title">{t('sectionActivities')}</h2>
			{#each activities as act (act.id)}
				<div class="resume-entry">
					<div class="resume-entry-header">
						<span class="resume-entry-title">{act.organization}</span>
						<span class="resume-entry-date">{act.location}</span>
					</div>
					<div class="resume-entry-header">
						<span class="resume-entry-subtitle">{act.role}</span>
						<span class="resume-entry-date">{formatDateRange(act.startDate, act.endDate)}</span>
					</div>
					{#if act.bullets && act.bullets.length > 0}
						<ul class="resume-bullets">
							{#each act.bullets as bullet (bullet.id)}
								{#if bullet.value}<li>{bullet.value}</li>{/if}
							{/each}
						</ul>
					{/if}
				</div>
			{/each}
		</section>
	{/if}

	{#if skills.length > 0}
		<section id="section-skills">
			<h2 class="resume-section-title">{t('sectionSkills')}</h2>
			{#each skills as skill (skill.id)}
				<div>
					<strong>{skill.category}:</strong> {skill.items}
				</div>
			{/each}
		</section>
	{/if}

	{#if awards.length > 0}
		<section id="section-awards">
			<h2 class="resume-section-title">{t('sectionAwards')}</h2>
			{#each awards as award (award.id)}
				<div class="resume-entry">
					<div class="resume-entry-header">
						<span class="resume-entry-title">{award.title}</span>
						<span class="resume-entry-date">{award.date}</span>
					</div>
					{#if award.issuer}
						<div class="resume-entry-subtitle">{award.issuer}</div>
					{/if}
					{#if award.description}
						<div>{award.description}</div>
					{/if}
				</div>
			{/each}
		</section>
	{/if}

	{#if !hasContent}
		<div class="text-center text-foreground/60 py-20">
			<p class="font-semibold text-lg">{t('emptyPreviewTitle')}</p>
			<p class="text-sm mt-2">{t('emptyPreviewText')}</p>
		</div>
	{/if}
</div>