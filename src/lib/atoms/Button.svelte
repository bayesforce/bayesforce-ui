<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';

  let {
    children,
    class: className = '',
    type = 'button',
    variant = 'primary',
    ...attributes
  }: HTMLButtonAttributes & { children: Snippet; variant?: 'primary' | 'secondary' | 'text' } = $props();
</script>

<button {...attributes} {type} class={`bf-button bf-button--${variant} ${className}`}>
  {@render children()}
</button>

<style>
  .bf-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.75rem;
    padding: 0.7rem 1.25rem;
    border: 1px solid transparent;
    border-radius: 0.25rem;
    background: var(--bf-signal-red, #e52329);
    color: #fff;
    font: 600 0.9375rem/1.4 var(--bf-font-body, sans-serif);
    cursor: pointer;
  }

  .bf-button--primary {
    border-color: var(--bf-signal-red, #e52329);
  }

  .bf-button--primary:hover:not(:disabled) {
    background: var(--bf-accent-text, #c51b21);
    border-color: var(--bf-accent-text, #c51b21);
  }

  .bf-button--secondary {
    border-color: var(--bf-border-gray, #e2e1dd);
    background: transparent;
    color: var(--bf-graphite, #202124);
  }

  .bf-button--secondary:hover:not(:disabled) {
    background: var(--bf-surface-ivory, #f0efeb);
  }

  .bf-button--text {
    background: transparent;
    color: var(--bf-accent-text, #c51b21);
  }

  .bf-button--text:hover:not(:disabled) {
    background: var(--bf-surface-ivory, #f0efeb);
  }

  .bf-button:focus-visible {
    outline: 2px solid var(--bf-graphite, #202124);
    outline-offset: 3px;
  }

  .bf-button:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
</style>
