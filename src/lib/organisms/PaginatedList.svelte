<script lang="ts" generics="T extends { id: string | number }">
  import type { Snippet } from "svelte";
  import Pager from "../molecules/Pager.svelte";
  let {
    items = [],
    page = $bindable(1),
    pageSize = 10,
    renderItem,
    emptyText = "No items",
    onPageChange,
  }: {
    items?: T[];
    page?: number;
    pageSize?: number;
    renderItem: Snippet<[T, number]>;
    emptyText?: string;
    onPageChange?: (page: number) => void;
  } = $props();
  let pages = $derived(Math.ceil(items.length / Math.max(1, pageSize)));
  let visible = $derived(
    items.slice(
      (Math.max(1, Math.min(page, pages)) - 1) * pageSize,
      Math.max(1, Math.min(page, pages)) * pageSize,
    ),
  );
</script>

<div class="bf-paginated-list">
  <div class="bf-paginated-list__items">
    {#each visible as item, i (item.id)}{@render renderItem(item, i)}{:else}<p
        class="bf-empty"
      >
        {emptyText}
      </p>{/each}
  </div>
  {#if pages > 1}<Pager totalPages={pages} bind:page {onPageChange} />{/if}
</div>
