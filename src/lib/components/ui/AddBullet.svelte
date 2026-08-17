<script lang="ts">
	import { Plus } from 'lucide-svelte';

	let { onclick }: { onclick: () => void } = $props();
</script>

<button
	type="button"
	onclick={onclick}
	class="flex gap-1.5 items-center text-sm text-ink-faint hover:text-teal cursor-pointer"
>
	<span>
		<Plus size={16} />
	</span>
	<span>Add bullet point</span>
</button>