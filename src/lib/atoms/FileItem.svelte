<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';

  type Slots = { root?: string; open?: string; thumbnail?: string; iconBox?: string; extBadge?: string; info?: string; name?: string; sub?: string; downloadBtn?: string };
  let {
    filename,
    description,
    fileSize,
    size = 32,
    iconSize,
    showFileName = true,
    hideExtension = false,
    thumbnailUrl,
    url,
    color,
    noBreak = false,
    onDownload,
    onOpen,
    class: className = '',
    classNames = {},
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    filename: string;
    description?: string;
    fileSize?: string;
    size?: number;
    iconSize?: number;
    showFileName?: boolean;
    hideExtension?: boolean;
    thumbnailUrl?: string;
    url?: string;
    color?: string;
    noBreak?: boolean;
    onDownload?: () => void;
    onOpen?: () => void;
    classNames?: Slots;
  } = $props();

  const extensionIndex = $derived(filename.lastIndexOf('.'));
  const hasExtension = $derived(extensionIndex > 0 && extensionIndex < filename.length - 1);
  const extension = $derived(hasExtension ? filename.slice(extensionIndex + 1).toUpperCase().slice(0, 4) : 'FILE');
  const displayName = $derived(hideExtension && hasExtension ? filename.slice(0, extensionIndex) : filename);
  const boxSize = $derived((iconSize ?? size) * 1.25);
  const glyphSize = $derived(Math.max(16, (iconSize ?? size) * 0.6));
  const details = $derived([fileSize, description].filter(Boolean).join(' · '));
</script>

{#snippet content()}
  {#if thumbnailUrl}
    <span class={`bf-file-item-thumbnail ${classNames.thumbnail ?? ''}`} style:width={`${boxSize}px`} style:height={`${boxSize}px`}><img src={thumbnailUrl} alt="" loading="lazy" /></span>
  {:else}
    <span class={`bf-file-item-icon-box ${classNames.iconBox ?? ''}`} style:width={`${boxSize}px`} style:height={`${boxSize}px`} style:border-color={color}>
      <Icon name="File" size={glyphSize} {color} />
      <span class={`bf-file-item-ext ${classNames.extBadge ?? ''}`} style:background-color={color}>{extension}</span>
    </span>
  {/if}
  {#if showFileName}
    <span class={`bf-file-item-info ${classNames.info ?? ''}`}>
      <span class={`bf-file-item-name ${noBreak ? 'bf-file-item-name--single' : ''} ${classNames.name ?? ''}`}>{displayName}</span>
      {#if details}<span class={`bf-file-item-sub ${classNames.sub ?? ''}`}>{details}</span>{/if}
    </span>
  {/if}
{/snippet}

<div {...attributes} class={`bf-file-item ${className} ${classNames.root ?? ''}`}>
  {#if url}
    <a href={url} class={`bf-file-item-open bf-file-item-open--interactive ${classNames.open ?? ''}`} aria-label={showFileName ? undefined : `Open ${filename}`} onclick={onOpen}>{@render content()}</a>
  {:else if onOpen}
    <button type="button" class={`bf-file-item-open bf-file-item-open--interactive ${classNames.open ?? ''}`} aria-label={showFileName ? undefined : `Open ${filename}`} onclick={onOpen}>{@render content()}</button>
  {:else}
    <span class={`bf-file-item-open ${classNames.open ?? ''}`}>{@render content()}</span>
  {/if}
  {#if onDownload}
    <button type="button" class={`bf-file-item-download ${classNames.downloadBtn ?? ''}`} aria-label={`Download ${filename}`} onclick={onDownload}><Icon name="Download" size={16} /></button>
  {/if}
</div>

<style>
  .bf-file-item { display: inline-flex; align-items: center; min-width: 0; max-width: 100%; overflow: hidden; border: 1px solid #e1e4e1; border-radius: 9px; background: white; color: var(--bf-graphite, #202124); font-family: var(--bf-font-body, sans-serif); }
  .bf-file-item-open { display: inline-flex; flex: 1; align-items: center; gap: 0.65rem; min-width: 0; padding: 0.45rem 0.7rem; border: 0; background: transparent; color: inherit; text-align: left; text-decoration: none; font: inherit; }
  .bf-file-item-open--interactive { cursor: pointer; }
  .bf-file-item-open--interactive:hover { background: #f7f8f7; }
  .bf-file-item-open--interactive:focus-visible, .bf-file-item-download:focus-visible { outline: 2px solid var(--bf-graphite, #202124); outline-offset: -2px; }
  .bf-file-item-icon-box, .bf-file-item-thumbnail { position: relative; display: inline-flex; flex: none; align-items: center; justify-content: center; overflow: hidden; border: 1px solid #dce1dd; border-radius: 6px; background: #f2f4f2; }
  .bf-file-item-thumbnail img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .bf-file-item-ext { position: absolute; right: 0; bottom: 0; max-width: 100%; padding: 0.1rem 0.2rem; border-radius: 4px 0 4px 0; background: #4e5852; color: white; font-size: 0.52rem; font-weight: 800; line-height: 1.1; letter-spacing: 0.02em; }
  .bf-file-item-info { display: flex; flex-direction: column; gap: 0.1rem; min-width: 0; }
  .bf-file-item-name { color: #28302b; font-size: 0.81rem; font-weight: 650; overflow-wrap: anywhere; }
  .bf-file-item-name--single { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bf-file-item-sub { overflow: hidden; color: #737b75; font-size: 0.72rem; text-overflow: ellipsis; white-space: nowrap; }
  .bf-file-item-download { display: inline-flex; flex: none; align-items: center; justify-content: center; align-self: stretch; min-width: 34px; padding: 0.35rem; border: 0; border-left: 1px solid #e1e4e1; background: transparent; color: #59645d; cursor: pointer; }
  .bf-file-item-download:hover { background: #f2f4f2; color: #28302b; }
</style>
