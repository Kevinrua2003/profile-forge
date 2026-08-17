<script lang="ts">
	import { Inbox } from 'lucide-svelte';

	let { message = 'No items added yet.' }: { message?: string } = $props();
</script>

<div class="text-center py-10 border-2 border-dashed border-line rounded-lg">
	<div class="flex justify-center mb-2">
		<Inbox size={20} class="text-seafoam" />
	</div>
	<p class="text-ink-faint">{message}</p>
</div>
