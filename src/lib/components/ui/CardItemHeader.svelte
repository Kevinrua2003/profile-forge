<script lang="ts">
	import { ArrowDown, ArrowUp, Minus } from 'lucide-svelte';
	import CustomTooltip from './CustomTooltip.svelte';
	import { resumeState } from '$lib/state/resume.svelte';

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
		resumeState.openConfirm(
			`Are you sure you want to remove this ${title} ${index + 1} item?`,
			onremove,
		);
	}
</script>

<div class="flex justify-between items-center mb-4">
	<div class="overflow-hidden font-medium flex gap-1">
		<span>{title}</span>
		<span>{index + 1}</span>
	</div>

	<div class="flex gap-2">
		{#if index > 0}
			<CustomTooltip label="Move Up" position="bottom">
				{#snippet trigger(setVisible)}
					<button
						type="button"
						onclick={(e) => {
							e.stopPropagation();
							onmoveup();
						}}
						onfocus={() => setVisible(true)}
						onblur={() => setVisible(false)}
						aria-label="Move Up"
						class="icon-btn bg-mist hover:bg-seafoam/50"
					>
						<ArrowUp size={16} />
					</button>
				{/snippet}
			</CustomTooltip>
		{/if}

		{#if index < itemsCount - 1}
			<CustomTooltip label="Move Down" position="bottom">
				{#snippet trigger(setVisible)}
					<button
						type="button"
						onclick={(e) => {
							e.stopPropagation();
							onmovedown();
						}}
						onfocus={() => setVisible(true)}
						onblur={() => setVisible(false)}
						aria-label="Move Down"
						class="icon-btn bg-mist hover:bg-seafoam/50"
					>
						<ArrowDown size={16} />
					</button>
				{/snippet}
			</CustomTooltip>
		{/if}

		<CustomTooltip label="Remove" position="bottom">
			{#snippet trigger(setVisible)}
					<button
						type="button"
						onclick={(e) => {
							e.stopPropagation();
							confirmRemove();
						}}
						onfocus={() => setVisible(true)}
						onblur={() => setVisible(false)}
						aria-label="Remove"
						class="icon-btn bg-destructive text-destructive-foreground hover:bg-destructive/85"
					>
						<Minus size={16} />
					</button>
			{/snippet}
		</CustomTooltip>
	</div>
</div>