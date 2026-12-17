<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    loading = false,
    label = "Loading",
    children,
    class: className = "",
  }: {
    loading?: boolean;
    label?: string;
    children?: Snippet;
    class?: string;
  } = $props();
</script>

<div class={`bf-loading-overlay ${className}`} aria-busy={loading}>
  {@render children?.()}
  {#if loading}<div
      class="bf-loading-overlay__veil"
      role="status"
      aria-live="polite"
    >
      <span class="bf-loading-overlay__spinner" aria-hidden="true"></span><span
        >{label}</span
      >
    </div>{/if}
</div>
