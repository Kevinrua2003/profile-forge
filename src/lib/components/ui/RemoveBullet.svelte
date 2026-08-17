<script lang="ts">
	import { X } from 'lucide-svelte';
	import CustomTooltip from './CustomTooltip.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	let { onclick }: { onclick: () => void } = $props();
</script>

<CustomTooltip label={t('remove')} position="bottom">
	{#snippet trigger(setVisible)}
		<button
			type="button"
			onclick={onclick}
			onfocus={() => setVisible(true)}
			onblur={() => setVisible(false)}
			aria-label={t('remove')}
			class="px-3 text-ink-faint hover:text-destructive cursor-pointer"
		>
			<X size={16} />
		</button>
	{/snippet}
</CustomTooltip>