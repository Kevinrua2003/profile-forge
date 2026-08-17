<script lang="ts">
	import { X } from 'lucide-svelte';
	import CustomTooltip from './CustomTooltip.svelte';

	let { onclick }: { onclick: () => void } = $props();
</script>

<CustomTooltip label="Remove" position="bottom">
	{#snippet trigger(setVisible)}
		<button
			type="button"
			onclick={onclick}
			onfocus={() => setVisible(true)}
			onblur={() => setVisible(false)}
			aria-label="Remove"
			class="px-3 text-ink-faint hover:text-destructive cursor-pointer"
		>
			<X size={16} />
		</button>
	{/snippet}
</CustomTooltip>