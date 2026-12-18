<script lang="ts">
  import type { Snippet } from 'svelte';
  let { loading = false, label = 'Loading', fullScreen = false, spinnerSize = 'md', children, class: className = '' }: {
    loading?: boolean; label?: string; fullScreen?: boolean;
    spinnerSize?: 'sm' | 'md' | 'lg'; children?: Snippet; class?: string;
  } = $props();
</script>
<div class={`bf-loading-overlay ${fullScreen ? 'bf-loading-overlay--fullscreen' : ''} ${className}`} aria-busy={loading}>
  {@render children?.()}
  {#if loading}<div class="bf-loading-overlay__veil" role="status" aria-live="polite"><span class={`bf-loading-overlay__spinner bf-loading-overlay__spinner--${spinnerSize}`} aria-hidden="true"></span><span>{label}</span></div>{/if}
</div>
