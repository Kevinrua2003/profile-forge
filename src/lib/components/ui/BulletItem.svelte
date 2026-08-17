<script lang="ts">
	import { fade } from 'svelte/transition';

	let { children } = $props();
</script>

<div
	class="flex gap-2 mb-2"
	in:fade={{ duration: 150 }}
	out:fade={{ duration: 120 }}
>
	{@render children()}
</div>