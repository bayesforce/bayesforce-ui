<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  import type { IconName } from './iconCatalogue.js';

  export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'accent' | 'danger' | 'text' | 'link';
  export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
  type Slots = { root?: string; label?: string; leftIcon?: string; rightIcon?: string; spinner?: string };

  let {
    children,
    class: className = '',
    classNames = {},
    type = 'button',
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    loading = false,
    loadingText,
    fullWidth = false,
    rounded = false,
    disabled = false,
    ...attributes
  }: HTMLButtonAttributes & {
    children?: Snippet;
    variant?: ButtonVariant;
    size?: ButtonSize;
    leftIcon?: IconName;
    rightIcon?: IconName;
    loading?: boolean;
    loadingText?: string;
    fullWidth?: boolean;
    rounded?: boolean;
    classNames?: Slots;
  } = $props();

  const iconSizes = { xs: 12, sm: 14, md: 16, lg: 18 } as const;
</script>

<button
  {...attributes}
  {type}
  disabled={disabled || loading}
  aria-busy={loading || undefined}
  class={`bf-button bf-button--${variant} bf-button--${size} ${fullWidth ? 'bf-button--full-width' : ''} ${rounded ? 'bf-button--rounded' : ''} ${className} ${classNames.root ?? ''}`}
>
  {#if loading}
    <span class={`bf-button-spinner ${classNames.spinner ?? ''}`} aria-hidden="true"><Icon name="Loading" size={iconSizes[size]} /></span>
    {#if loadingText}<span class={classNames.label ?? ''}>{loadingText}</span>
    {:else if children}<span class={classNames.label ?? ''}>{@render children()}</span>{/if}
  {:else}
    {#if leftIcon}<span class={classNames.leftIcon ?? ''}><Icon name={leftIcon} size={iconSizes[size]} /></span>{/if}
    {#if children}<span class={classNames.label ?? ''}>{@render children()}</span>{/if}
    {#if rightIcon}<span class={classNames.rightIcon ?? ''}><Icon name={rightIcon} size={iconSizes[size]} /></span>{/if}
  {/if}
</button>

<style>
  .bf-button { display: inline-flex; flex: none; align-items: center; justify-content: center; gap: 0.5rem; box-sizing: border-box; border: 1px solid transparent; border-radius: 6px; font-family: var(--bf-font-body, sans-serif); font-weight: 650; line-height: 1; text-decoration: none; white-space: nowrap; user-select: none; cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease; }
  .bf-button--xs { min-height: 28px; padding: 0 10px; font-size: 12px; }
  .bf-button--sm { min-height: 32px; padding: 0 12px; font-size: 13px; }
  .bf-button--md { min-height: 40px; padding: 0 16px; font-size: 14px; }
  .bf-button--lg { min-height: 48px; padding: 0 20px; font-size: 15px; }
  .bf-button--full-width { width: 100%; }
  .bf-button--rounded { border-radius: 999px; }
  .bf-button--primary { border-color: var(--bf-graphite, #202124); background: var(--bf-graphite, #202124); color: white; }
  .bf-button--primary:hover:not(:disabled) { border-color: var(--bf-graphite-hover, #35373a); background: var(--bf-graphite-hover, #35373a); }
  .bf-button--secondary { border-color: #dfe2e0; background: #f3f4f3; color: var(--bf-graphite, #202124); }
  .bf-button--secondary:hover:not(:disabled) { border-color: #d0d4d1; background: #e9ebea; }
  .bf-button--outline { border-color: #cdd1ce; background: transparent; color: var(--bf-graphite, #202124); }
  .bf-button--outline:hover:not(:disabled) { border-color: var(--bf-graphite, #202124); background: #f6f6f4; }
  .bf-button--accent { border-color: var(--bf-signal-red, #e52329); background: var(--bf-signal-red, #e52329); color: white; }
  .bf-button--accent:hover:not(:disabled) { border-color: var(--bf-accent-text, #c51b21); background: var(--bf-accent-text, #c51b21); }
  .bf-button--danger { border-color: #bf4d55; background: #bf4d55; color: white; }
  .bf-button--danger:hover:not(:disabled) { border-color: #a43a42; background: #a43a42; }
  .bf-button--text, .bf-button--link { background: transparent; color: var(--bf-graphite, #202124); }
  .bf-button--text:hover:not(:disabled) { background: #f3f4f3; }
  .bf-button--link { min-height: 0; padding: 0; }
  .bf-button--link:hover:not(:disabled) { text-decoration: underline; text-underline-offset: 3px; }
  .bf-button:focus-visible { outline: 2px solid var(--bf-graphite, #202124); outline-offset: 3px; }
  .bf-button:disabled { opacity: 0.5; cursor: not-allowed; }
  .bf-button-spinner { display: inline-flex; animation: bf-button-spin 1s linear infinite; }
  @keyframes bf-button-spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .bf-button { transition: none; } .bf-button-spinner { animation-duration: 2s; } }
</style>
