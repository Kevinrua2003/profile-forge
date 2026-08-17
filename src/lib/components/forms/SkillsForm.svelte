<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { generateId } from '$lib/utils/formatDate';
	import CardItem from '../ui/CardItem.svelte';
	import CardItemHeader from '../ui/CardItemHeader.svelte';
	import AddButton from '../ui/AddButton.svelte';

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
		List your skills by category. Common categories include Technical Skills, Languages, and Interests.
	</p>

	{#each resumeState.resumeData.skills as skill, index (skill.id)}
		<CardItem>
			<CardItemHeader
				title="Category"
				index={index}
				itemsCount={resumeState.resumeData.skills.length}
				onmoveup={() => resumeState.moveItem('skills', skill.id, -1)}
				onmovedown={() => resumeState.moveItem('skills', skill.id, 1)}
				onremove={() => resumeState.removeSkill(skill.id)}
			/>

			<div class="space-y-4">
				<div>
					<label class="form-label">Category Name</label>
					<input
						type="text"
						class="form-input"
						placeholder="Technical Skills, Languages, Interests, etc."
						value={skill.category}
						oninput={(e) => resumeState.updateSkill(skill.id, { category: e.currentTarget.value })}
					/>
				</div>

				<div>
					<label class="form-label">Skills (comma-separated)</label>
					<input
						type="text"
						class="form-input"
						placeholder={getPlaceholder(skill.category)}
						value={skill.items}
						oninput={(e) => resumeState.updateSkill(skill.id, { items: e.currentTarget.value })}
					/>
				</div>
			</div>
		</CardItem>
	{/each}

	<AddButton label="Add Skill Category" onclick={handleAdd} />
</div>