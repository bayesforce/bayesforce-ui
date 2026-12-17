<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  export type SkeletonVariant = 'rect' | 'circle' | 'text' | 'avatar' | 'button' | 'input' | 'image' | 'title' | 'paragraph';
  export type SkeletonSize = 'sm' | 'md' | 'lg';
  export type SkeletonDimension = number | string;
  export type SkeletonParagraph = boolean | { rows?: number; width?: SkeletonDimension | SkeletonDimension[] };
  let { loading, active = true, avatar = false, title = false, paragraph = false, round = false, variant = 'rect', size = 'md', shape = 'rounded', block = false, rows = 3, width, height, children, class: className = '', classNames = {}, ...attributes }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { loading?: boolean; active?: boolean; avatar?: boolean; title?: boolean; paragraph?: SkeletonParagraph; round?: boolean; variant?: SkeletonVariant; size?: SkeletonSize; shape?: 'rounded' | 'pill' | 'circle' | 'square'; block?: boolean; rows?: number; width?: SkeletonDimension | SkeletonDimension[]; height?: SkeletonDimension; children?: Snippet; classNames?: { root?: string; avatar?: string; content?: string; title?: string; paragraph?: string; row?: string } } = $props();
  let compound = $derived(avatar || title || Boolean(paragraph));
  let paragraphRows = $derived(typeof paragraph === 'object' ? paragraph.rows ?? 3 : rows);
  let paragraphWidths = $derived(typeof paragraph === 'object' ? paragraph.width : undefined);
  const dimension = (value: SkeletonDimension | undefined) => value === undefined ? undefined : typeof value === 'number' ? `${value}px` : value;
  function rowWidth(index: number, count: number, setting?: SkeletonDimension | SkeletonDimension[]) {
    if (Array.isArray(setting)) return dimension(setting[index] ?? '100%');
    if (setting !== undefined) return dimension(setting);
    return index === count - 1 ? '65%' : index === count - 2 ? '92%' : '100%';
  }
</script>

{#if loading === false}
  {#if children}{@render children()}{/if}
{:else if compound}
  <div {...attributes} class={`bf-skeleton-compound ${round ? 'bf-skeleton--round' : ''} ${className} ${classNames.root ?? ''}`} role="status" aria-label="Loading">
    {#if avatar}<span class={`bf-skeleton bf-skeleton--avatar bf-skeleton--${size} ${active ? '' : 'bf-skeleton--static'} ${classNames.avatar ?? ''}`} aria-hidden="true"></span>{/if}
    <div class={`bf-skeleton-content ${classNames.content ?? ''}`} aria-hidden="true">
      {#if title}<span class={`bf-skeleton bf-skeleton--title ${active ? '' : 'bf-skeleton--static'} ${classNames.title ?? ''}`}></span>{/if}
      {#if paragraph}<div class={`bf-skeleton-paragraph ${classNames.paragraph ?? ''}`}>{#each Array.from({ length: paragraphRows }) as _, index}<span class={`bf-skeleton bf-skeleton--row ${active ? '' : 'bf-skeleton--static'} ${classNames.row ?? ''}`} style:width={rowWidth(index, paragraphRows, paragraphWidths)}></span>{/each}</div>{/if}
    </div>
  </div>
{:else if variant === 'paragraph'}
  <div {...attributes} class={`bf-skeleton-paragraph ${className} ${classNames.root ?? ''}`} aria-hidden="true">
    {#each Array.from({ length: rows }) as _, index}<span class={`bf-skeleton bf-skeleton--row ${active ? '' : 'bf-skeleton--static'}`} style:width={rowWidth(index, rows, width)} aria-hidden="true"></span>{/each}
  </div>
{:else}
  <div {...attributes} class={`bf-skeleton bf-skeleton--${variant} bf-skeleton--${size} bf-skeleton--shape-${shape} ${block ? 'bf-skeleton--block' : ''} ${active ? '' : 'bf-skeleton--static'} ${className} ${classNames.root ?? ''}`} style:width={Array.isArray(width) ? undefined : dimension(width)} style:height={dimension(height)} aria-hidden="true"></div>
{/if}
