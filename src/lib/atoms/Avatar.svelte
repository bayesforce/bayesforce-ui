<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import type { AvatarSize, AvatarStatus } from './types.js';

  /** Optional classes for each rendered part; useful when a product needs a local adjustment. */
  type Slots = { wrapper?: string; root?: string; image?: string; initials?: string; status?: string };
  let {
    name,
    src,
    alt,
    size = 'md',
    status,
    color,
    class: className = '',
    classNames = {},
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    name?: string;
    src?: string;
    alt?: string;
    size?: AvatarSize;
    status?: AvatarStatus;
    color?: string;
    classNames?: Slots;
  } = $props();

  // Store the URL that failed, so a new src renders immediately without stale error state.
  let failedSrc = $state<string | undefined>();
  let showImage = $derived(Boolean(src) && failedSrc !== src);
  // Fallback text is derived only from the current name, so no placeholder identity is shown.
  let initials = $derived((() => {
    const words = name?.trim().split(/\s+/).filter(Boolean) ?? [];
    if (words.length > 1) return `${words[0][0]}${words[1][0]}`.toLocaleUpperCase();
    return words[0]?.slice(0, 2).toLocaleUpperCase() ?? '';
  })());
  let statusLabel = $derived(status ? status[0].toUpperCase() + status.slice(1) : undefined);
</script>

<div class={`bf-avatar-wrapper bf-avatar--${size} ${classNames.wrapper ?? ''}`}>
  <div
    {...attributes}
    class={`bf-avatar ${className} ${classNames.root ?? ''}`}
    style:background-color={color}
    role={name || alt ? 'img' : undefined}
    aria-label={name || alt || undefined}
  >
    {#if showImage}
      <img src={src} alt="" class={classNames.image ?? ''} onerror={() => { failedSrc = src; }} />
    {:else if initials}
      <span class={classNames.initials ?? ''}>{initials}</span>
    {/if}
  </div>
  {#if status}
    <span class={`bf-avatar-status bf-avatar-status--${status} ${classNames.status ?? ''}`} role="status" aria-label={`Status: ${statusLabel}`} title={statusLabel}></span>
  {/if}
</div>

<style>
  .bf-avatar-wrapper { --avatar-size: 40px; position: relative; display: inline-flex; flex: none; width: var(--avatar-size); height: var(--avatar-size); vertical-align: middle; }
  .bf-avatar--xs { --avatar-size: 24px; --avatar-font: 10px; --status-size: 8px; }
  .bf-avatar--sm { --avatar-size: 32px; --avatar-font: 12px; --status-size: 10px; }
  .bf-avatar--md { --avatar-size: 40px; --avatar-font: 14px; --status-size: 12px; }
  .bf-avatar--lg { --avatar-size: 48px; --avatar-font: 16px; --status-size: 14px; }
  .bf-avatar--xl { --avatar-size: 64px; --avatar-font: 22px; --status-size: 18px; }
  .bf-avatar { display: grid; place-items: center; width: 100%; height: 100%; overflow: hidden; border-radius: 50%; background: var(--bf-surface-ivory, #f0efeb); color: var(--bf-graphite, #202124); font: 700 var(--avatar-font)/1 var(--bf-font-body, sans-serif); }
  .bf-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .bf-avatar-status { position: absolute; right: 0; bottom: 0; width: var(--status-size); height: var(--status-size); box-sizing: border-box; border: 2px solid white; border-radius: 50%; }
  .bf-avatar-status--online { background: #278800; }
  .bf-avatar-status--offline { background: #8e9e9c; }
  .bf-avatar-status--busy { background: #d32029; }
  .bf-avatar-status--away { background: #ad4e00; }
</style>
