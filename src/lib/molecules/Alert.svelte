<script lang="ts">
  import type { Snippet } from 'svelte';
  import Button from '../atoms/Button.svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  let { title, description, children, severity = 'info', variant = 'subtle', layout = 'inline', icon, action, onAction, closeable = false, onClose, class: className = '' }: {
    title?: string; description?: string; children?: Snippet; severity?: 'info' | 'success' | 'warning' | 'error'; variant?: 'accent' | 'subtle' | 'solid' | 'outline'; layout?: 'inline' | 'block'; icon?: IconName | false; action?: string; onAction?: () => void; closeable?: boolean; onClose?: () => void; class?: string;
  } = $props();
  let visible = $state(true);
  const icons: Record<string, IconName> = { info: 'InfoCircle', success: 'CheckCircle', warning: 'Alert', error: 'AlertCircle' };
</script>

{#if visible}
  <div class={`bf-alert bf-alert--${severity} bf-alert--${variant} bf-alert--${layout} ${className}`} role={severity === 'error' ? 'alert' : 'status'}>
    {#if icon !== false}<Icon name={icon ?? icons[severity]} size="md" />{/if}
    <div class="bf-alert__content">{#if title}<strong>{title}</strong>{/if}{#if description}<p>{description}</p>{/if}{#if children}{@render children()}{/if}</div>
    {#if action}<Button variant="text" size="sm" onclick={onAction}>{action}</Button>{/if}
    {#if closeable}<button type="button" class="bf-alert__close" aria-label="Dismiss alert" onclick={() => { visible = false; onClose?.(); }}><Icon name="Close" size="sm" /></button>{/if}
  </div>
{/if}
