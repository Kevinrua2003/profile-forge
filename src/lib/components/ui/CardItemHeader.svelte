<script lang="ts">
	import { ArrowDown, ArrowUp, Minus } from 'lucide-svelte';
	import CustomTooltip from './CustomTooltip.svelte';
	import { resumeState } from '$lib/state/resume.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	let {
		title,
		index,
		itemsCount,
		onmoveup,
		onmovedown,
		onremove,
	}: {
		title: string;
		index: number;
		itemsCount: number;
		onmoveup: () => void;
		onmovedown: () => void;
		onremove: () => void;
	} = $props();

	function confirmRemove() {
		resumeState.openConfirm(t('confirmRemove', { title, n: index + 1 }), onremove);
	}
</script>

<div class="flex justify-between items-center mb-4">
	<div class="overflow-hidden font-medium flex gap-1">
		<span>{title}</span>
		<span>{index + 1}</span>
	</div>

	<div class="flex gap-2">
		{#if index > 0}
			<CustomTooltip label={t('moveUp')} position="bottom">
				{#snippet trigger(setVisible)}
					<button
						type="button"
						onclick={(e) => {
							e.stopPropagation();
							onmoveup();
						}}
						onfocus={() => setVisible(true)}
						onblur={() => setVisible(false)}
						aria-label={t('moveUp')}
						class="icon-btn bg-mist hover:bg-seafoam/50"
					>
						<ArrowUp size={16} />
					</button>
				{/snippet}
			</CustomTooltip>
		{/if}

		{#if index < itemsCount - 1}
			<CustomTooltip label={t('moveDown')} position="bottom">
				{#snippet trigger(setVisible)}
					<button
						type="button"
						onclick={(e) => {
							e.stopPropagation();
							onmovedown();
						}}
						onfocus={() => setVisible(true)}
						onblur={() => setVisible(false)}
						aria-label={t('moveDown')}
						class="icon-btn bg-mist hover:bg-seafoam/50"
					>
						<ArrowDown size={16} />
					</button>
				{/snippet}
			</CustomTooltip>
		{/if}

		<CustomTooltip label={t('remove')} position="bottom">
			{#snippet trigger(setVisible)}
					<button
						type="button"
						onclick={(e) => {
							e.stopPropagation();
							confirmRemove();
						}}
						onfocus={() => setVisible(true)}
						onblur={() => setVisible(false)}
						aria-label={t('remove')}
						class="icon-btn bg-destructive text-destructive-foreground hover:bg-destructive/85"
					>
						<Minus size={16} />
					</button>
			{/snippet}
		</CustomTooltip>
	</div>
</div>