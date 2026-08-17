<script lang="ts">
	import { ChevronDown, ChevronUp } from 'lucide-svelte';
	import { t } from '$lib/i18n/locale.svelte';

	interface Tab {
		id: number;
		name: string;
		shortName: string;
	}

	let {
		tabs,
		currentTab,
		onTabClick,
	}: {
		tabs: Tab[];
		currentTab: number;
		onTabClick: (tab: number) => void;
	} = $props();

	let isOpen = $state(false);
	let dropdownEl: HTMLDivElement | undefined;

	const activeTab = $derived(tabs.find((t) => t.id === currentTab) ?? tabs[0]);

	function handleClickOutside(event: MouseEvent) {
		if (dropdownEl && !dropdownEl.contains(event.target as Node)) {
			isOpen = false;
		}
	}
</script>

<svelte:window onmousedown={handleClickOutside} />

<div aria-label={t('tabsAria')} class="w-full">
	<!-- Mobile -->
	<div bind:this={dropdownEl} class="sm:hidden relative">
		<div class="border border-line rounded-xl bg-paper shadow-sm overflow-hidden">
			<button
				onclick={() => (isOpen = !isOpen)}
				class="w-full flex items-center justify-between p-4"
			>
				<span class="font-semibold text-sm">{activeTab.name}</span>
				{#if isOpen}
					<ChevronUp class="h-4 w-4 text-ink-faint" />
				{:else}
					<ChevronDown class="h-4 w-4 text-ink-faint" />
				{/if}
			</button>

			{#if isOpen}
				<div class="absolute w-full top-16 z-50 p-2 rounded-xl bg-paper shadow-sm border border-line">
					{#each tabs as tab (tab.id)}
						<button
							onclick={() => {
								onTabClick(tab.id);
								isOpen = false;
							}}
							class={`w-full px-3 py-3 text-left text-sm transition-colors ${tab.id === currentTab ? 'bg-navy text-navy-foreground font-semibold rounded-md' : 'hover:bg-mist text-ink-faint'}`}
						>
							{tab.name}
						</button>
					{/each}
				</div>
			{/if}
		</div>
	</div>

	<!-- Desktop -->
	<div class="hidden sm:block">
<div class="flex border-b border-line">
				{#each tabs as tab (tab.id)}
					<button
						onclick={() => onTabClick(tab.id)}
						class={`relative px-2 py-5 text-sm font-semibold transition-colors flex-1 min-w-0 cursor-pointer rounded-t-md overflow-hidden whitespace-nowrap text-ellipsis ${tab.id === currentTab ? 'text-navy-foreground bg-navy' : 'text-ink-faint hover:bg-mist'}`}
					>
						{tab.shortName}

					{#if tab.id === currentTab}
						<span class="absolute left-0 bottom-0 h-0.5 w-full bg-navy rounded-full"></span>
					{/if}
				</button>
			{/each}
		</div>
	</div>
</div>