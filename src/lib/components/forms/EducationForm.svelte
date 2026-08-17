<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { generateId } from '$lib/utils/formatDate';
	import type { Education } from '$lib/types/resume';
	import CardItem from '../ui/CardItem.svelte';
	import CardItemHeader from '../ui/CardItemHeader.svelte';
	import BulletItem from '../ui/BulletItem.svelte';
	import AddBullet from '../ui/AddBullet.svelte';
	import RemoveBullet from '../ui/RemoveBullet.svelte';
	import AddButton from '../ui/AddButton.svelte';
	import NoItem from '../ui/NoItem.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	function handleAdd() {
		const newEducation: Education = {
			id: generateId(),
			institution: '',
			degree: '',
			field: '',
			location: '',
			startDate: '',
			endDate: '',
			current: false,
			gpa: '',
			honors: '',
			relevantCoursework: '',
			bullets: [{ id: generateId(), value: '' }],
		};
		resumeState.addEducation(newEducation);
	}

	function handleBulletChange(eduId: string, bulletIndex: number, value: string) {
		const edu = resumeState.resumeData.education.find((e) => e.id === eduId);
		if (!edu) return;

		const newBullets = [...edu.bullets];
		newBullets[bulletIndex] = { ...newBullets[bulletIndex], value };
		resumeState.updateEducation(eduId, { bullets: newBullets });
	}

	function addBullet(eduId: string) {
		const edu = resumeState.resumeData.education.find((e) => e.id === eduId);
		if (!edu) return;

		resumeState.updateEducation(eduId, {
			bullets: [...edu.bullets, { id: generateId(), value: '' }],
		});
	}

	function removeBullet(eduId: string, bulletIndex: number) {
		const edu = resumeState.resumeData.education.find((e) => e.id === eduId);
		if (!edu || edu.bullets.length <= 1) return;

		resumeState.updateEducation(eduId, {
			bullets: edu.bullets.filter((_, idx) => idx !== bulletIndex),
		});
	}
</script>

<div class="flex flex-col gap-6">
	{#each resumeState.resumeData.education as edu, index (edu.id)}
		<CardItem>
			<CardItemHeader
				title={t('sectionEducation')}
				index={index}
				itemsCount={resumeState.resumeData.education.length}
				onmoveup={() => resumeState.moveItem('education', edu.id, -1)}
				onmovedown={() => resumeState.moveItem('education', edu.id, 1)}
				onremove={() => resumeState.removeEducation(edu.id)}
			/>

			<div class="space-y-4 mt-4">
				<div>
					<label class="form-label" for="{edu.id}-institution">{t('eduInstitution')}</label>
					<input
						type="text"
						id="{edu.id}-institution"
						class="form-input w-full"
						placeholder="University of the Philippines"
						value={edu.institution}
						oninput={(e) => resumeState.updateEducation(edu.id, { institution: e.currentTarget.value })}
					/>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="form-label" for="{edu.id}-degree">{t('eduDegree')}</label>
						<input
							type="text"
							id="{edu.id}-degree"
							class="form-input w-full"
							placeholder="Bachelor of Science"
							value={edu.degree}
							oninput={(e) => resumeState.updateEducation(edu.id, { degree: e.currentTarget.value })}
						/>
					</div>
					<div>
						<label class="form-label" for="{edu.id}-field">{t('eduField')}</label>
						<input
							type="text"
							id="{edu.id}-field"
							class="form-input w-full"
							placeholder="Computer Science"
							value={edu.field}
							oninput={(e) => resumeState.updateEducation(edu.id, { field: e.currentTarget.value })}
						/>
					</div>
				</div>

				<div>
					<label class="form-label" for="{edu.id}-location">{t('eduLocation')}</label>
					<input
						type="text"
						id="{edu.id}-location"
						class="form-input w-full"
						placeholder="Metro Manila, Philippines"
						value={edu.location}
						oninput={(e) => resumeState.updateEducation(edu.id, { location: e.currentTarget.value })}
					/>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="form-label" for="{edu.id}-startDate">{t('eduStartDate')}</label>
						<input
							type="month"
							id="{edu.id}-startDate"
							class="form-input w-full"
							value={edu.startDate}
							oninput={(e) => resumeState.updateEducation(edu.id, { startDate: e.currentTarget.value })}
						/>
					</div>
					<div>
						<label class="form-label" for="{edu.id}-endDate">{t('eduEndDate')}</label>
						<input
							type="month"
							id="{edu.id}-endDate"
							class="form-input w-full"
							value={edu.endDate}
							disabled={edu.current}
							oninput={(e) => resumeState.updateEducation(edu.id, { endDate: e.currentTarget.value })}
						/>
					</div>
				</div>

				<div class="w-fit">
					<label class="flex items-center gap-2 cursor-pointer">
						<input
							type="checkbox"
							checked={edu.current}
							onchange={(e) =>
								resumeState.updateEducation(edu.id, {
									current: e.currentTarget.checked,
									endDate: e.currentTarget.checked ? '' : edu.endDate,
								})}
							class="w-4 h-4"
						/>
						<span class="text-sm">{t('eduCurrent')}</span>
					</label>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label class="form-label" for="{edu.id}-gpa">{t('eduGpa')}</label>
						<input
							type="text"
							id="{edu.id}-gpa"
							class="form-input w-full"
							placeholder="1.25/5.0"
							value={edu.gpa || ''}
							oninput={(e) => resumeState.updateEducation(edu.id, { gpa: e.currentTarget.value })}
						/>
					</div>
					<div>
						<label class="form-label" for="{edu.id}-honors">{t('eduHonors')}</label>
						<input
							type="text"
							id="{edu.id}-honors"
							class="form-input w-full"
							placeholder="Cum Laude"
							value={edu.honors || ''}
							oninput={(e) => resumeState.updateEducation(edu.id, { honors: e.currentTarget.value })}
						/>
					</div>
				</div>

				<div>
					<label class="form-label" for="{edu.id}-coursework">{t('eduCoursework')}</label>
					<input
						type="text"
						id="{edu.id}-coursework"
						class="form-input w-full"
						placeholder="Algorithms, Database Systems"
						value={edu.relevantCoursework || ''}
						oninput={(e) =>
							resumeState.updateEducation(edu.id, { relevantCoursework: e.currentTarget.value })}
					/>
				</div>

				<div>
					<p class="form-label">{t('eduBullets')}</p>
					<p class="text-xs text-ink-faint mb-2">
						{t('eduBulletHint')}
					</p>

					{#each edu.bullets as bullet, bulletIndex (bullet.id)}
						<BulletItem>
							<input
								type="text"
								class="form-input flex-1"
								placeholder="Studies in Software Engineering, Web Developing, Discrete Mathematics, and etc"
								value={bullet.value}
								oninput={(e) => handleBulletChange(edu.id, bulletIndex, e.currentTarget.value)}
							/>
							{#if edu.bullets.length > 1}
								<RemoveBullet onclick={() => removeBullet(edu.id, bulletIndex)} />
							{/if}
						</BulletItem>
					{/each}

					<AddBullet onclick={() => addBullet(edu.id)} />
				</div>
			</div>
		</CardItem>
	{/each}

	{#if resumeState.resumeData.education.length === 0}
		<NoItem message={t('eduNoItems')} />
	{/if}

	<AddButton label={t('eduAdd')} onclick={handleAdd} />
</div>