<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { generateId } from '$lib/utils/formatDate';
	import type { Award } from '$lib/types/resume';
	import CardItem from '../ui/CardItem.svelte';
	import CardItemHeader from '../ui/CardItemHeader.svelte';
	import AddButton from '../ui/AddButton.svelte';
	import NoItem from '../ui/NoItem.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	function handleAdd() {
		const newAward: Award = {
			id: generateId(),
			title: '',
			issuer: '',
			date: '',
			description: '',
		};
		resumeState.addAward(newAward);
	}
</script>

<div class="flex flex-col gap-6">
	<p class="text-sm text-ink-faint">
		{t('awardsHint')}
	</p>

	{#each resumeState.resumeData.awards as award, index (award.id)}
		<CardItem>
			<CardItemHeader
				title={t('awardTitle')}
				index={index}
				itemsCount={resumeState.resumeData.awards.length}
				onmoveup={() => resumeState.moveItem('awards', award.id, -1)}
				onmovedown={() => resumeState.moveItem('awards', award.id, 1)}
				onremove={() => resumeState.removeAward(award.id)}
			/>

			<div class="space-y-4">
				<div>
					<label class="form-label" for="{award.id}-title">{t('awardTitle')}</label>
					<input
						type="text"
						id="{award.id}-title"
						class="form-input"
						placeholder="Presidential Scholar"
						value={award.title}
						oninput={(e) => resumeState.updateAward(award.id, { title: e.currentTarget.value })}
					/>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="form-label" for="{award.id}-issuer">{t('awardIssuer')}</label>
						<input
							type="text"
							id="{award.id}-issuer"
							class="form-input"
							placeholder="University of Philippines"
							value={award.issuer}
							oninput={(e) => resumeState.updateAward(award.id, { issuer: e.currentTarget.value })}
						/>
					</div>
					<div>
						<label class="form-label" for="{award.id}-date">{t('awardDate')}</label>
						<input
							type="text"
							id="{award.id}-date"
							class="form-input"
							placeholder="2023"
							value={award.date}
							oninput={(e) => resumeState.updateAward(award.id, { date: e.currentTarget.value })}
						/>
					</div>
				</div>

				<div>
					<label class="form-label" for="{award.id}-description">{t('awardDescription')}</label>
					<input
						type="text"
						id="{award.id}-description"
						class="form-input"
						placeholder="Awarded to top 5% of students for academic excellence"
						value={award.description || ''}
						oninput={(e) => resumeState.updateAward(award.id, { description: e.currentTarget.value })}
					/>
				</div>
			</div>
		</CardItem>
	{/each}

	{#if resumeState.resumeData.awards.length === 0}
		<NoItem message={t('awardNoItems')} />
	{/if}

	<AddButton label={t('awardAdd')} onclick={handleAdd} />
</div>