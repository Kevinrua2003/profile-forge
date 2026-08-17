<script lang="ts">
	import { Plus } from 'lucide-svelte';
	import { t } from '$lib/i18n/locale.svelte';

	let {
		label = t('addDefault'),
		onclick,
		className = '',
	}: {
		label?: string;
		onclick: () => void;
		className?: string;
	} = $props();
</script>

<button
	type="button"
	onclick={onclick}
	class="add-btn {className}"
>
	<span>
		<Plus size={18} />
	</span>
	<span>{label}</span>
</button>