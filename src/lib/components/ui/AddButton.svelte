<script lang="ts">
	import { Plus } from 'lucide-svelte';

	let {
		label = 'Add',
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