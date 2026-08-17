<script lang="ts">
	import type { Snippet } from 'svelte';

	type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

	let {
		label,
		position = 'top',
		trigger,
		className = '',
	}: {
		label: string;
		position?: TooltipPosition;
		trigger: Snippet<[(v: boolean) => void]>;
		className?: string;
	} = $props();

	let visible = $state(false);

	const positionClasses: Record<TooltipPosition, string> = {
		top: 'bottom-full left-1/2 -translate-x-1/2 mb-2.5',
		bottom: 'top-full left-1/2 -translate-x-1/2 mt-2.5',
		left: 'right-full top-1/2 -translate-y-1/2 mr-2.5',
		right: 'left-full top-1/2 -translate-y-1/2 ml-2.5',
	};

	const arrowClasses: Record<TooltipPosition, string> = {
		top: 'bottom-[-5px] left-1/2 -translate-x-1/2 border-b border-r',
		bottom: 'top-[-5px] left-1/2 -translate-x-1/2 border-t border-l',
		left: 'right-[-5px] top-1/2 -translate-y-1/2 border-t border-r',
		right: 'left-[-5px] top-1/2 -translate-y-1/2 border-b border-l',
	};
</script>

<div
	class="relative inline-flex items-center justify-center"
	role="presentation"
	onmouseenter={() => (visible = true)}
	onmouseleave={() => (visible = false)}
>
	{@render trigger((v) => (visible = v))}

	<div
		role="tooltip"
		aria-hidden={!visible}
		class={`absolute z-50 pointer-events-none whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-all duration-200 ease-in-out bg-navy text-navy-foreground border border-line shadow-lg ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} ${positionClasses[position]} ${className}`}
	>
		{label}
		<div
			class={`absolute h-2 w-2 rotate-45 bg-navy border-line ${arrowClasses[position]}`}
		></div>
	</div>
</div>