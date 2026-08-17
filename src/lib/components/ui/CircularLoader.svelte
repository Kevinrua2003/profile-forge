<script lang="ts">
	let { size = 40, strokeWidth = 4, color = 'currentColor' } = $props();

	const center = $derived(size / 2);
	const radius = $derived((size - strokeWidth) / 2);
	const circumference = $derived(2 * Math.PI * radius);
</script>

<div class="flex items-center justify-center">
	<svg
		width={size}
		height={size}
		viewBox={`0 0 ${size} ${size}`}
		class="loader-spin"
		style:--circumference={circumference}
	>
		<circle
			cx={center}
			cy={center}
			r={radius}
			fill="transparent"
			stroke="currentColor"
			stroke-width={strokeWidth}
			class="text-current opacity-20"
		/>
		<circle
			cx={center}
			cy={center}
			r={radius}
			fill="transparent"
			stroke={color}
			stroke-width={strokeWidth}
			stroke-dasharray={circumference}
			stroke-linecap="round"
			class="loader-dash"
		/>
	</svg>
</div>

<style>
	.loader-spin {
		transform-origin: 50% 50%;
		animation: loader-rotate 1.5s linear infinite;
	}

	.loader-dash {
		stroke-dashoffset: var(--circumference);
		animation: loader-dash 1.5s ease-in-out infinite;
	}

	@keyframes loader-rotate {
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes loader-dash {
		0% {
			stroke-dashoffset: var(--circumference);
		}
		50% {
			stroke-dashoffset: calc(var(--circumference) / 4);
		}
		100% {
			stroke-dashoffset: var(--circumference);
		}
	}
</style>