<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { generateId } from '$lib/utils/formatDate';
	import type { Activity } from '$lib/types/resume';
	import CardItem from '../ui/CardItem.svelte';
	import CardItemHeader from '../ui/CardItemHeader.svelte';
	import BulletItem from '../ui/BulletItem.svelte';
	import AddBullet from '../ui/AddBullet.svelte';
	import RemoveBullet from '../ui/RemoveBullet.svelte';
	import AddButton from '../ui/AddButton.svelte';
	import NoItem from '../ui/NoItem.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	function handleAdd() {
		const newActivity: Activity = {
			id: generateId(),
			organization: '',
			role: '',
			location: '',
			startDate: '',
			endDate: '',
			bullets: [{ id: generateId(), value: '' }],
		};
		resumeState.addActivity(newActivity);
	}

	function handleBulletChange(actId: string, bulletIndex: number, value: string) {
		const act = resumeState.resumeData.activities.find((a) => a.id === actId);
		if (!act) return;

		const newBullets = [...act.bullets];
		newBullets[bulletIndex] = { ...newBullets[bulletIndex], value };
		resumeState.updateActivity(actId, { bullets: newBullets });
	}

	function addBullet(actId: string) {
		const act = resumeState.resumeData.activities.find((a) => a.id === actId);
		if (!act) return;

		resumeState.updateActivity(actId, {
			bullets: [...act.bullets, { id: generateId(), value: '' }],
		});
	}

	function removeBullet(actId: string, bulletIndex: number) {
		const act = resumeState.resumeData.activities.find((a) => a.id === actId);
		if (!act || act.bullets.length <= 1) return;

		resumeState.updateActivity(actId, {
			bullets: act.bullets.filter((_, idx) => idx !== bulletIndex),
		});
	}
</script>

<div class="flex flex-col gap-6">
	{#each resumeState.resumeData.activities as act, index (act.id)}
		<CardItem>
			<CardItemHeader
				title={t('actOrganization')}
				index={index}
				itemsCount={resumeState.resumeData.activities.length}
				onmoveup={() => resumeState.moveItem('activities', act.id, -1)}
				onmovedown={() => resumeState.moveItem('activities', act.id, 1)}
				onremove={() => resumeState.removeActivity(act.id)}
			/>

			<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
				<div class="space-y-2">
					<label class="form-label font-medium" for="{act.id}-organization">{t('actOrganization')}</label>
					<input
						type="text"
						id="{act.id}-organization"
						class="form-input w-full"
						placeholder="Junior Philippines Computer Society"
						value={act.organization}
						oninput={(e) => resumeState.updateActivity(act.id, { organization: e.currentTarget.value })}
					/>
				</div>

				<div class="space-y-2">
					<label class="form-label font-medium" for="{act.id}-role">{t('actRole')}</label>
					<input
						type="text"
						id="{act.id}-role"
						class="form-input w-full"
						placeholder="President"
						value={act.role}
						oninput={(e) => resumeState.updateActivity(act.id, { role: e.currentTarget.value })}
					/>
				</div>

				<div class="md:col-span-2 space-y-2">
					<label class="form-label font-medium" for="{act.id}-location">{t('actLocation')}</label>
					<input
						type="text"
						id="{act.id}-location"
						class="form-input w-full"
						placeholder="Metro Manila, Philippines"
						value={act.location}
						oninput={(e) => resumeState.updateActivity(act.id, { location: e.currentTarget.value })}
					/>
				</div>

				<div class="space-y-2">
					<label class="form-label font-medium" for="{act.id}-startDate">{t('actStartDate')}</label>
					<input
						type="month"
						id="{act.id}-startDate"
						class="form-input w-full"
						value={act.startDate}
						oninput={(e) => resumeState.updateActivity(act.id, { startDate: e.currentTarget.value })}
					/>
				</div>

				<div class="space-y-2">
					<label class="form-label font-medium" for="{act.id}-endDate">{t('actEndDate')}</label>
					<input
						type="month"
						id="{act.id}-endDate"
						class="form-input w-full mb-0!"
						value={act.endDate}
						oninput={(e) => resumeState.updateActivity(act.id, { endDate: e.currentTarget.value })}
					/>
				</div>
			</div>

			<div class="mt-6 space-y-3">
				<p class="form-label font-medium block">{t('actAchievements')}</p>

				{#each act.bullets as bullet, bulletIndex (bullet.id)}
					<BulletItem>
						<input
							type="text"
							class="form-input flex-1"
							placeholder="Led organization of 200+ members..."
							value={bullet.value}
							oninput={(e) => handleBulletChange(act.id, bulletIndex, e.currentTarget.value)}
						/>
						{#if act.bullets.length > 1}
							<RemoveBullet onclick={() => removeBullet(act.id, bulletIndex)} />
						{/if}
					</BulletItem>
				{/each}

				<AddBullet onclick={() => addBullet(act.id)} />
			</div>
		</CardItem>
	{/each}

	{#if resumeState.resumeData.activities.length === 0}
		<NoItem message={t('actNoItems')} />
	{/if}

	<AddButton label={t('actAdd')} onclick={handleAdd} />
</div>