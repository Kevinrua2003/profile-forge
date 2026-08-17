<script lang="ts">
	import { fade } from 'svelte/transition';

	let { children } = $props();
</script>

<div class="item-card">
	<div in:fade={{ duration: 150 }} out:fade={{ duration: 120 }}>
		{@render children()}
	</div>
</div>