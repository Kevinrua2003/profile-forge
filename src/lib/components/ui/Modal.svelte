<script lang="ts">
	import { X } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import { fade, scale } from 'svelte/transition';
	import CustomTooltip from './CustomTooltip.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	let {
		isOpen,
		message,
		onConfirm = () => {},
		onClose = () => {},
	}: {
		isOpen: boolean;
		message: string;
		onConfirm?: () => void;
		onClose?: () => void;
	} = $props();

	let dialogEl = $state<HTMLDivElement | undefined>();
	let previouslyFocused = $state<HTMLElement | null>(null);

	const FOCUSABLE =
		'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

	// The modal only renders while isOpen, so mount/open and destroy/close align.
	onMount(() => {
		document.body.style.overflow = 'hidden';
		previouslyFocused = document.activeElement as HTMLElement;
		dialogEl?.focus();

		return () => {
			document.body.style.overflow = 'unset';
			previouslyFocused?.focus();
			previouslyFocused = null;
		};
	});

	function trapFocus(event: KeyboardEvent) {
		if (event.key !== 'Tab' || !dialogEl) return;

		const focusables = [...dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
			(el) => el.offsetParent !== null,
		);
		if (focusables.length === 0) return;

		const first = focusables[0];
		const last = focusables[focusables.length - 1];

		if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogEl)) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	}
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && onClose()} />

{#if isOpen}
	<div
		class="fixed inset-0 z-[9999] flex items-center justify-center bg-navy/50 backdrop-blur-sm p-4 sm:p-8"
		role="presentation"
		onclick={(e) => {
			if (e.target === e.currentTarget) onClose();
		}}
		onkeydown={(e) => e.key === 'Escape' && onClose()}
		in:fade={{ duration: 150 }}
		out:fade={{ duration: 120 }}
	>
		<div
			bind:this={dialogEl}
			role="dialog"
			aria-modal="true"
			aria-labelledby="confirm-dialog-title"
			tabindex="-1"
			onkeydown={trapFocus}
			class="relative w-full max-w-md rounded-lg bg-paper p-6 shadow-lg"
			in:scale={{ duration: 150, start: 0.95 }}
			out:scale={{ duration: 120, start: 0.95 }}
		>
			<div class="absolute top-2 right-2">
				<CustomTooltip label={t('modalClose')} position="bottom">
					{#snippet trigger(setVisible)}
						<button
							type="button"
							onclick={onClose}
							onfocus={() => setVisible(true)}
							onblur={() => setVisible(false)}
							aria-label={t('modalClose')}
							class="hidden md:flex p-2 text-ink-soft hover:text-ink cursor-pointer"
						>
							<X size={20} />
						</button>
					{/snippet}
				</CustomTooltip>
			</div>

			<div>
				<h2 id="confirm-dialog-title" class="text-lg font-semibold text-ink">{t('confirmAction')}</h2>

				<p class="mt-2 text-sm text-ink-soft">{message}</p>

				<div class="mt-8 flex justify-end gap-3">
					<button
						type="button"
						onclick={onClose}
						class="btn btn-outline"
					>
						{t('modalCancel')}
					</button>

					<button
						type="button"
						onclick={onConfirm}
						class="btn btn-danger-solid"
					>
						{t('modalConfirm')}
					</button>
				</div>
			</div>
		</div>
	</div>
{/if}