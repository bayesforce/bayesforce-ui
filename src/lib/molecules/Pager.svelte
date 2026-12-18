<script lang="ts">
  import Icon from '../atoms/Icon.svelte';

  let { totalPages, page = $bindable(1), pageSize = $bindable(10), pageSizeOptions = [10, 20, 50, 100], onPageChange, onPageSizeChange, withGoTo = false, withSizeSelector = false, withEdges = false, withControls = true, siblings = 1, disabled = false, variant = 'paged', class: className = '' }: {
    totalPages: number; page?: number; pageSize?: number; pageSizeOptions?: number[]; onPageChange?: (page: number) => void; onPageSizeChange?: (size: number) => void;
    withGoTo?: boolean; withSizeSelector?: boolean; withEdges?: boolean; withControls?: boolean; siblings?: number; disabled?: boolean; variant?: 'paged' | 'compact'; class?: string;
  } = $props();
  let goTo = $state('');
  let goToId = $props.id();
  let lastPage = $derived(Math.max(0, Math.floor(totalPages)));
  let current = $derived(lastPage ? Math.max(1, Math.min(Math.floor(page), lastPage)) : 0);

  function setPage(next: number) {
    if (disabled || !lastPage || !Number.isFinite(next)) return;
    const clamped = Math.max(1, Math.min(Math.floor(next), lastPage));
    if (clamped === current) return;
    page = clamped;
    onPageChange?.(clamped);
  }
  function setSize(event: Event) {
    const next = Number((event.currentTarget as HTMLSelectElement).value);
    if (disabled || !Number.isFinite(next) || next <= 0) return;
    pageSize = next;
    onPageSizeChange?.(next);
  }
  function submitGoTo(event: SubmitEvent) {
    event.preventDefault();
    if (!goTo.trim()) return;
    setPage(Number(goTo));
    goTo = '';
  }
  function range() {
    if (!lastPage) return [] as (number | 'dots')[];
    const radius = Math.max(0, Math.floor(siblings));
    const kept = new Set([1, lastPage]);
    for (let i = Math.max(1, current - radius); i <= Math.min(lastPage, current + radius); i++) kept.add(i);
    if (current <= radius + 2) for (let i = 1; i <= Math.min(lastPage, radius * 2 + 3); i++) kept.add(i);
    if (current >= lastPage - radius - 1) for (let i = Math.max(1, lastPage - (radius * 2 + 2)); i <= lastPage; i++) kept.add(i);
    const sorted = [...kept].sort((a, b) => a - b);
    const result: (number | 'dots')[] = [];
    for (const value of sorted) {
      const prior = result.at(-1);
      if (typeof prior === 'number' && value - prior > 1) {
        if (value - prior === 2) result.push(prior + 1);
        else result.push('dots');
      }
      result.push(value);
    }
    return result;
  }
</script>

<nav class={`bf-pager ${className}`} aria-label="Pagination">
  {#if withSizeSelector}<label class="bf-pager__size">Show <select value={pageSize} onchange={setSize} {disabled} aria-label="Items per page">{#each pageSizeOptions as option}<option value={option}>{option} / page</option>{/each}</select></label>{/if}
  <div class="bf-pager__controls">
    {#if withEdges}<button type="button" aria-label="First page" disabled={disabled || current <= 1} onclick={() => setPage(1)}><Icon name="ChevronLeft" size="xs" /><Icon name="ChevronLeft" size="xs" /></button>{/if}
    {#if withControls}<button type="button" aria-label="Previous page" disabled={disabled || current <= 1} onclick={() => setPage(current - 1)}><Icon name="ChevronLeft" size="sm" /></button>{/if}
    {#if variant === 'paged'}
      {#each range() as item, index (`${item}-${index}`)}
        {#if item === 'dots'}<span class="bf-pager__dots" aria-hidden="true">…</span>
        {:else}<button type="button" class:bf-pager__page--active={item === current} aria-label={`Page ${item}`} aria-current={item === current ? 'page' : undefined} disabled={disabled} onclick={() => setPage(item)}>{item}</button>{/if}
      {/each}
    {:else}<span class="bf-pager__summary">Page {current} of {lastPage}</span>{/if}
    {#if withControls}<button type="button" aria-label="Next page" disabled={disabled || current >= lastPage} onclick={() => setPage(current + 1)}><Icon name="ChevronRight" size="sm" /></button>{/if}
    {#if withEdges}<button type="button" aria-label="Last page" disabled={disabled || current >= lastPage} onclick={() => setPage(lastPage)}><Icon name="ChevronRight" size="xs" /><Icon name="ChevronRight" size="xs" /></button>{/if}
  </div>
  {#if withGoTo}<form class="bf-pager__goto" onsubmit={submitGoTo}><label for={goToId}>Go to</label><input id={goToId} type="text" inputmode="numeric" pattern="[0-9]*" min="1" max={lastPage} bind:value={goTo} {disabled} aria-label="Go to page" /><button type="submit" disabled={disabled || !lastPage}>Go</button></form>{/if}
</nav>
