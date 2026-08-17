<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { generateId } from '$lib/utils/formatDate';
	import type { Experience } from '$lib/types/resume';
	import CardItem from '../ui/CardItem.svelte';
	import CardItemHeader from '../ui/CardItemHeader.svelte';
	import BulletItem from '../ui/BulletItem.svelte';
	import AddBullet from '../ui/AddBullet.svelte';
	import RemoveBullet from '../ui/RemoveBullet.svelte';
	import AddButton from '../ui/AddButton.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	function handleAdd() {
		const newExperience: Experience = {
			id: generateId(),
			company: '',
			position: '',
			location: '',
			startDate: '',
			endDate: '',
			current: false,
			bullets: [{ id: generateId(), value: '' }],
		};
		resumeState.addExperience(newExperience);
	}

	function handleBulletChange(expId: string, bulletIndex: number, value: string) {
		const exp = resumeState.resumeData.experience.find((e) => e.id === expId);
		if (!exp) return;

		const newBullets = [...exp.bullets];
		newBullets[bulletIndex] = { ...newBullets[bulletIndex], value };
		resumeState.updateExperience(expId, { bullets: newBullets });
	}

	function addBullet(expId: string) {
		const exp = resumeState.resumeData.experience.find((e) => e.id === expId);
		if (!exp) return;

		resumeState.updateExperience(expId, {
			bullets: [...exp.bullets, { id: generateId(), value: '' }],
		});
	}

	function removeBullet(expId: string, bulletIndex: number) {
		const exp = resumeState.resumeData.experience.find((e) => e.id === expId);
		if (!exp || exp.bullets.length <= 1) return;

		resumeState.updateExperience(expId, {
			bullets: exp.bullets.filter((_, idx) => idx !== bulletIndex),
		});
	}
</script>

<div class="flex flex-col gap-6">
	{#each resumeState.resumeData.experience as exp, index (exp.id)}
		<CardItem>
			<CardItemHeader
				title={t('sectionExperience')}
				index={index}
				itemsCount={resumeState.resumeData.experience.length}
				onmoveup={() => resumeState.moveItem('experience', exp.id, -1)}
				onmovedown={() => resumeState.moveItem('experience', exp.id, 1)}
				onremove={() => resumeState.removeExperience(exp.id)}
			/>

			<div class="space-y-4">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="form-label" for="{exp.id}-company">{t('expCompany')}</label>
						<input
							type="text"
							id="{exp.id}-company"
							class="form-input"
							placeholder="XYZ Corp"
							value={exp.company}
							oninput={(e) => resumeState.updateExperience(exp.id, { company: e.currentTarget.value })}
						/>
					</div>

					<div>
						<label class="form-label" for="{exp.id}-position">{t('expPosition')}</label>
						<input
							type="text"
							id="{exp.id}-position"
							class="form-input"
							placeholder="Software Engineer"
							value={exp.position}
							oninput={(e) => resumeState.updateExperience(exp.id, { position: e.currentTarget.value })}
						/>
					</div>
				</div>

				<div>
					<label class="form-label" for="{exp.id}-location">{t('expLocation')}</label>
					<input
						type="text"
						id="{exp.id}-location"
						class="form-input"
						placeholder="Manila, Philippines"
						value={exp.location}
						oninput={(e) => resumeState.updateExperience(exp.id, { location: e.currentTarget.value })}
					/>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="form-label" for="{exp.id}-startDate">{t('expStartDate')}</label>
						<input
							type="month"
							id="{exp.id}-startDate"
							class="form-input"
							value={exp.startDate}
							oninput={(e) => resumeState.updateExperience(exp.id, { startDate: e.currentTarget.value })}
						/>
					</div>

					<div>
						<label class="form-label" for="{exp.id}-endDate">{t('expEndDate')}</label>
						<input
							type="month"
							id="{exp.id}-endDate"
							class="form-input"
							value={exp.endDate}
							disabled={exp.current}
							oninput={(e) => resumeState.updateExperience(exp.id, { endDate: e.currentTarget.value })}
						/>
					</div>
				</div>

				<div class="w-fit">
					<label class="flex items-center gap-2 cursor-pointer">
						<input
							type="checkbox"
							checked={exp.current}
							onchange={(e) =>
								resumeState.updateExperience(exp.id, {
									current: e.currentTarget.checked,
									endDate: e.currentTarget.checked ? '' : exp.endDate,
								})}
							class="w-4 h-4"
						/>
						<span class="text-sm">{t('expCurrent')}</span>
					</label>
				</div>

				<div>
					<p class="form-label">{t('expBullets')}</p>
					<p class="text-xs text-ink-faint mb-2">
						{t('expBulletHint')}
					</p>

					{#each exp.bullets as bullet, bulletIndex (bullet.id)}
						<BulletItem>
							<input
								type="text"
								class="form-input flex-1"
								placeholder="Built a web app for XYZ Corp"
								value={bullet.value}
								oninput={(e) => handleBulletChange(exp.id, bulletIndex, e.currentTarget.value)}
							/>
							{#if exp.bullets.length > 1}
								<RemoveBullet onclick={() => removeBullet(exp.id, bulletIndex)} />
							{/if}
						</BulletItem>
					{/each}

					<AddBullet onclick={() => addBullet(exp.id)} />
				</div>
			</div>
		</CardItem>
	{/each}

	<AddButton label={t('expAdd')} onclick={handleAdd} />
</div>