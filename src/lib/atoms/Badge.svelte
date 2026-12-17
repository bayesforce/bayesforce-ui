<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    children,
    class: className = '',
    tone = 'neutral',
    ...attributes
  }: HTMLAttributes<HTMLSpanElement> & {
    children: Snippet;
    tone?: 'neutral' | 'accent';
  } = $props();
</script>

<span {...attributes} class={`bf-badge bf-badge--${tone} ${className}`}>
  {@render children()}
</span>

<style>
  .bf-badge {
    display: inline-flex;
    align-items: center;
    min-height: 1.75rem;
    padding: 0.25rem 0.625rem;
    border: 1px solid var(--bf-border-gray, #e2e1dd);
    border-radius: 999px;
    background: var(--bf-warm-white, #faf9f6);
    color: var(--bf-graphite, #202124);
    font: 700 0.75rem/1.2 var(--bf-font-body, sans-serif);
    letter-spacing: 0.02em;
  }

  .bf-badge--accent {
    border-color: var(--bf-signal-red, #e52329);
    color: var(--bf-accent-text, #c51b21);
  }
</style>
