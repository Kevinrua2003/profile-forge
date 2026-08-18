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
		<div class="border border-line rounded-lg bg-paper overflow-hidden">
			<button
				onclick={() => (isOpen = !isOpen)}
				class="w-full flex items-center justify-between px-3 py-2.5"
			>
				<span class="flex items-center gap-2">
					<span class="text-xs font-bold text-teal tabular-nums">
						{String(activeTab.id).padStart(2, '0')}
					</span>
					<span class="font-semibold text-sm">{activeTab.name}</span>
				</span>
				{#if isOpen}
					<ChevronUp class="h-4 w-4 text-ink-faint" />
				{:else}
					<ChevronDown class="h-4 w-4 text-ink-faint" />
				{/if}
			</button>

			{#if isOpen}
				<div class="absolute w-full top-full mt-1 z-50 p-1 rounded-lg bg-paper shadow-lg border border-line">
					{#each tabs as tab (tab.id)}
						<button
							onclick={() => {
								onTabClick(tab.id);
								isOpen = false;
							}}
							class={`w-full flex items-center gap-2 px-3 py-2.5 text-left text-sm transition-colors rounded-md ${tab.id === currentTab ? 'bg-teal text-navy-foreground font-semibold' : 'hover:bg-mist text-ink-soft'}`}
						>
							<span class="text-xs font-bold tabular-nums {tab.id === currentTab ? 'text-ink' : 'text-ink-faint'}">
								{String(tab.id).padStart(2, '0')}
							</span>
							{tab.name}
						</button>
					{/each}
				</div>
			{/if}
		</div>
	</div>

	<!-- Desktop: file tabs -->
	<div class="hidden sm:block">
		<div
			class="flex border border-b-0 border-line rounded-t-lg overflow-hidden"
			role="tablist"
			aria-label={t('tabsAria')}
		>
			{#each tabs as tab (tab.id)}
				<button
					role="tab"
					aria-selected={tab.id === currentTab}
					onclick={() => onTabClick(tab.id)}
					class={`relative flex flex-1 min-w-0 items-center justify-center gap-1.5 px-2 py-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-ring/60 ${
						tab.id === currentTab
							? 'bg-paper text-ink'
							: 'bg-mist/60 text-ink-faint hover:bg-mist hover:text-ink'
					}`}
				>
					<span
						class="text-[10px] font-bold tabular-nums ${tab.id === currentTab ? 'text-teal' : 'text-ink-faint/70'}"
					>
						{String(tab.id).padStart(2, '0')}
					</span>
					<span class="truncate">{tab.shortName}</span>
					{#if tab.id === currentTab}
						<span class="absolute left-0 right-0 -top-px h-[2px] bg-teal"></span>
					{/if}
				</button>
			{/each}
		</div>
	</div>
</div>