<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { generateId } from '$lib/utils/formatDate';
	import type { Project } from '$lib/types/resume';
	import CardItem from '../ui/CardItem.svelte';
	import CardItemHeader from '../ui/CardItemHeader.svelte';
	import AddButton from '../ui/AddButton.svelte';
	import NoItem from '../ui/NoItem.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	function handleAdd() {
		const newProject: Project = {
			id: generateId(),
			name: '',
			description: '',
			link: '',
			tech: '',
		};
		resumeState.addProject(newProject);
	}
</script>

<div class="m-3 pb-2">
	<p class="form-label">{t('prjHint')}</p>
</div>

<div class="flex flex-col gap-6">
	{#each resumeState.resumeData.projects as prj, index (prj.id)}
		<CardItem>
			<CardItemHeader
				title={t('sectionProjects')}
				index={index}
				itemsCount={resumeState.resumeData.projects.length}
				onmoveup={() => resumeState.moveItem('projects', prj.id, -1)}
				onmovedown={() => resumeState.moveItem('projects', prj.id, 1)}
				onremove={() => resumeState.removeProject(prj.id)}
			/>

			<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
				<div class="space-y-2">
					<label class="form-label font-medium" for="{prj.id}-name">{t('prjName')}</label>
					<input
						type="text"
						id="{prj.id}-name"
						class="form-input w-full"
						placeholder="Task Manager App"
						value={prj.name}
						oninput={(e) => resumeState.updateProject(prj.id, { name: e.currentTarget.value })}
					/>
				</div>

				<div class="space-y-2">
					<label class="form-label font-medium" for="{prj.id}-link">{t('prjLink')}</label>
					<input
						type="url"
						id="{prj.id}-link"
						class="form-input w-full"
						placeholder="https://github.com/johndoe/task-manager"
						value={prj.link}
						oninput={(e) => resumeState.updateProject(prj.id, { link: e.currentTarget.value })}
					/>
				</div>

				<div class="space-y-2">
					<label class="form-label font-medium" for="{prj.id}-tech">{t('prjTech')}</label>
					<input
						type="text"
						id="{prj.id}-tech"
						class="form-input w-full"
						placeholder="React, Node.js, MongoDB"
						value={prj.tech}
						oninput={(e) => resumeState.updateProject(prj.id, { tech: e.currentTarget.value })}
					/>
				</div>

				<div class="md:col-span-2 space-y-2">
					<label class="form-label font-medium" for="{prj.id}-description">{t('prjDescription')}</label>
					<textarea
						id="{prj.id}-description"
						class="form-input w-full"
						rows="3"
						placeholder="A brief description of the project, its purpose, and your role."
						value={prj.description}
						oninput={(e) => resumeState.updateProject(prj.id, { description: e.currentTarget.value })}
					></textarea>
				</div>
			</div>
		</CardItem>
	{/each}

	{#if resumeState.resumeData.projects.length === 0}
		<NoItem message={t('prjNoItems')} />
	{/if}

	<AddButton label={t('prjAdd')} onclick={handleAdd} />
</div>