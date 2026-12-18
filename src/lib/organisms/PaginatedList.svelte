<script lang="ts" generics="T extends { id: string | number }">
  import type { Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import Pager from '../molecules/Pager.svelte';
  let { items = [], page = $bindable(1), pageSize = $bindable(10), renderItem, emptyText = 'No items', onPageChange, layout = 'list', loading = false, withSizeSelector = false, pageSizeOptions = [5, 10, 20], showSummary = true, class: className = '' }: {
    items?: T[]; page?: number; pageSize?: number; renderItem: Snippet<[T, number]>; emptyText?: string; onPageChange?: (page: number) => void;
    layout?: 'list' | 'grid'; loading?: boolean; withSizeSelector?: boolean; pageSizeOptions?: number[]; showSummary?: boolean; class?: string;
  } = $props();
  let pages = $derived(Math.ceil(items.length / Math.max(1, pageSize)));
  let safePage = $derived(Math.max(1, Math.min(page, pages || 1)));
  let visible = $derived(items.slice((safePage - 1) * pageSize, safePage * pageSize));
</script>
<div class={`bf-paginated-list bf-paginated-list--${layout} ${className}`} aria-busy={loading}>
  <div class="bf-paginated-list__items">{#if loading}{#each Array.from({ length: Math.min(4, pageSize) }) as _}<div class="bf-paginated-list__skeleton"><span></span><span></span></div>{/each}{:else}{#each visible as item, i (item.id)}{@render renderItem(item, (safePage - 1) * pageSize + i)}{:else}<div class="bf-paginated-list__empty"><Icon name="Search" size="lg" /><strong>{emptyText}</strong><span>Try another search or add a new item.</span></div>{/each}{/if}</div>
  {#if pages > 1 || withSizeSelector}<footer>{#if showSummary}<span>{items.length ? `${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, items.length)} of ${items.length}` : '0 results'}</span>{/if}<Pager totalPages={pages} bind:page bind:pageSize {withSizeSelector} {pageSizeOptions} {onPageChange} /></footer>{/if}
</div>
