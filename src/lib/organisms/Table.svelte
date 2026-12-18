<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import Pager from '../molecules/Pager.svelte';

  export type DataRow = Record<string, unknown>;
  export type DataColumn = {
    key: string;
    header: string;
    sortable?: boolean;
    align?: 'left' | 'center' | 'right';
    width?: string;
    format?: (value: unknown, row: DataRow, index: number) => string;
  };

  let {
    data = [], columns = [], rowKey = 'id', selectable = false,
    selected = $bindable<string[]>([]), onSelectionChange, onRowClick, onSortChange,
    pageSize = 10, paginated = false, emptyText = 'No results',
    size = 'md', striped = false, bordered = false, hoverable = true, loading = false,
    renderCell, class: className = ''
  }: {
    data?: DataRow[]; columns?: DataColumn[];
    rowKey?: string | ((row: DataRow, index: number) => string | number);
    selectable?: boolean; selected?: string[];
    onSelectionChange?: (ids: string[], rows: DataRow[]) => void;
    onRowClick?: (row: DataRow, index: number) => void;
    onSortChange?: (columnKey: string, direction: 'asc' | 'desc') => void;
    pageSize?: number; paginated?: boolean; emptyText?: string;
    size?: 'sm' | 'md' | 'lg'; striped?: boolean; bordered?: boolean; hoverable?: boolean; loading?: boolean;
    renderCell?: Snippet<[DataColumn, DataRow, number]>; class?: string;
  } = $props();

  let sortKey = $state('');
  let direction = $state<1 | -1>(1);
  let page = $state(1);
  let sorted = $derived(sortKey ? [...data].sort((a, b) => direction * String(a[sortKey] ?? '').localeCompare(String(b[sortKey] ?? ''), undefined, { numeric: true })) : data);
  let pages = $derived(Math.ceil(sorted.length / Math.max(1, pageSize)));
  let safePage = $derived(Math.max(1, Math.min(page, pages || 1)));
  let visible = $derived(paginated ? sorted.slice((safePage - 1) * pageSize, safePage * pageSize) : sorted);
  let visibleKeys = $derived(visible.map((row) => key(row)));
  let allSelected = $derived(visibleKeys.length > 0 && visibleKeys.every((id) => selected.includes(id)));
  let someSelected = $derived(visibleKeys.some((id) => selected.includes(id)) && !allSelected);
  let selectAllInput = $state<HTMLInputElement>();
  $effect(() => { if (selectAllInput) selectAllInput.indeterminate = someSelected; });

  function key(row: DataRow) {
    const index = data.indexOf(row);
    return String(typeof rowKey === 'function' ? rowKey(row, index) : row[rowKey] ?? index);
  }
  function sort(column: DataColumn) {
    if (!column.sortable) return;
    direction = sortKey === column.key && direction === 1 ? -1 : 1;
    sortKey = column.key;
    page = 1;
    onSortChange?.(column.key, direction === 1 ? 'asc' : 'desc');
  }
  function report() { onSelectionChange?.(selected, data.filter((row) => selected.includes(key(row)))); }
  function toggle(id: string) {
    selected = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
    report();
  }
  function all() {
    selected = allSelected ? selected.filter((id) => !visibleKeys.includes(id)) : [...new Set([...selected, ...visibleKeys])];
    report();
  }
</script>

<div class={`bf-table bf-table--${size} ${striped ? 'bf-table--striped' : ''} ${bordered ? 'bf-table--bordered' : ''} ${hoverable ? 'bf-table--hoverable' : ''} ${className}`} aria-busy={loading}>
  <div class="bf-table__scroll">
    <table>
      <thead><tr>
        {#if selectable}<th scope="col" class="bf-table__select"><input bind:this={selectAllInput} type="checkbox" aria-label="Select all visible rows" checked={allSelected} disabled={loading || !visible.length} onchange={all} /></th>{/if}
        {#each columns as column (column.key)}<th scope="col" style:width={column.width} style:text-align={column.align} aria-sort={column.sortable ? sortKey === column.key ? direction === 1 ? 'ascending' : 'descending' : 'none' : undefined}>
          {#if column.sortable}<button type="button" disabled={loading} onclick={() => sort(column)}><span>{column.header}</span><Icon name={sortKey === column.key ? direction === 1 ? 'ArrowUp' : 'ArrowDown' : 'ArrowDown'} size="xs" /></button>{:else}{column.header}{/if}
        </th>{/each}
      </tr></thead>
      <tbody>
        {#if loading}
          {#each Array.from({ length: Math.min(4, Math.max(2, pageSize)) }) as _, i}<tr class="bf-table__skeleton">{#each Array.from({ length: columns.length + (selectable ? 1 : 0) }) as _, j}<td><span style:width={`${45 + ((i + j) % 3) * 20}%`}></span></td>{/each}</tr>{/each}
        {:else}
          {#each visible as row, index (key(row))}<tr class:bf-table__clickable={!!onRowClick} onclick={() => onRowClick?.(row, data.indexOf(row))}>
            {#if selectable}<td class="bf-table__select" onclick={(event) => event.stopPropagation()}><input type="checkbox" aria-label={`Select row ${index + 1}`} checked={selected.includes(key(row))} onchange={() => toggle(key(row))} /></td>{/if}
            {#each columns as column (column.key)}<td style:text-align={column.align}>{#if renderCell}{@render renderCell(column, row, data.indexOf(row))}{:else}{column.format?.(row[column.key], row, data.indexOf(row)) ?? String(row[column.key] ?? '—')}{/if}</td>{/each}
          </tr>{:else}<tr><td colspan={columns.length + (selectable ? 1 : 0)} class="bf-empty">{emptyText}</td></tr>{/each}
        {/if}
      </tbody>
    </table>
  </div>
  {#if paginated && pages > 1}<div class="bf-table__footer"><span>{(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, data.length)} of {data.length}</span><Pager totalPages={pages} bind:page /></div>{/if}
</div>
