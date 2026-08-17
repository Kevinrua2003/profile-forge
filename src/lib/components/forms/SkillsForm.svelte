<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { generateId } from '$lib/utils/formatDate';
	import CardItem from '../ui/CardItem.svelte';
	import CardItemHeader from '../ui/CardItemHeader.svelte';
	import AddButton from '../ui/AddButton.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	function handleAdd() {
		resumeState.addSkill({ id: generateId(), category: '', items: '' });
	}

	function getPlaceholder(category: string) {
		switch (category) {
			case 'Technical':
				return 'Python, R, SQL, Excel, React, Next.js, Node.js, MongoDB';
			case 'Languages':
				return 'English, Filipino, etc.';
			case 'Interests':
			case 'Hobbies':
				return 'Reading, Writing, Listening, Speaking';
			default:
				return '';
		}
	}
</script>

<div class="space-y-6">
	<p class="text-sm text-ink-faint">
		{t('skillsHint')}
	</p>

	{#each resumeState.resumeData.skills as skill, index (skill.id)}
		<CardItem>
			<CardItemHeader
				title={t('skillCategory')}
				index={index}
				itemsCount={resumeState.resumeData.skills.length}
				onmoveup={() => resumeState.moveItem('skills', skill.id, -1)}
				onmovedown={() => resumeState.moveItem('skills', skill.id, 1)}
				onremove={() => resumeState.removeSkill(skill.id)}
			/>

			<div class="space-y-4">
				<div>
					<label class="form-label" for="{skill.id}-category">{t('skillCategoryName')}</label>
					<input
						type="text"
						id="{skill.id}-category"
						class="form-input"
						placeholder="Technical Skills, Languages, Interests, etc."
						value={skill.category}
						oninput={(e) => resumeState.updateSkill(skill.id, { category: e.currentTarget.value })}
					/>
				</div>

				<div>
					<label class="form-label" for="{skill.id}-items">{t('skillItems')}</label>
					<input
						type="text"
						id="{skill.id}-items"
						class="form-input"
						placeholder={getPlaceholder(skill.category)}
						value={skill.items}
						oninput={(e) => resumeState.updateSkill(skill.id, { items: e.currentTarget.value })}
					/>
				</div>
			</div>
		</CardItem>
	{/each}

	<AddButton label={t('skillAdd')} onclick={handleAdd} />
</div>