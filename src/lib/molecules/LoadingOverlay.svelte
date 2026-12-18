<script lang="ts">
  import type { Snippet } from 'svelte';
  import Loader from '../atoms/Loader.svelte';
  let { loading = false, label = 'Loading', fullScreen = false, spinnerSize = 'md', children, class: className = '' }: {
    loading?: boolean; label?: string; fullScreen?: boolean;
    spinnerSize?: 'sm' | 'md' | 'lg'; children?: Snippet; class?: string;
  } = $props();
</script>
<div class={`bf-loading-overlay ${fullScreen ? 'bf-loading-overlay--fullscreen' : ''} ${className}`} aria-busy={loading}>
  {@render children?.()}
  {#if loading}<div class="bf-loading-overlay__veil"><Loader size={spinnerSize} aria-label={label} /><span aria-hidden="true">{label}</span></div>{/if}
</div>
