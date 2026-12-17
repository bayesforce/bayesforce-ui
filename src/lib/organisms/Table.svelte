<script lang="ts">
  import Pager from "../molecules/Pager.svelte";
  export type DataColumn = {
    key: string;
    header: string;
    sortable?: boolean;
    align?: "left" | "center" | "right";
    width?: string;
    format?: (value: unknown, row: Record<string, unknown>) => string;
  };
  export type DataRow = Record<string, unknown>;
  let {
    data = [],
    columns = [],
    rowKey = "id",
    selectable = false,
    selected = $bindable<string[]>([]),
    onSelectionChange,
    pageSize = 10,
    paginated = false,
    emptyText = "No results",
  }: {
    data?: DataRow[];
    columns?: DataColumn[];
    rowKey?: string;
    selectable?: boolean;
    selected?: string[];
    onSelectionChange?: (ids: string[]) => void;
    pageSize?: number;
    paginated?: boolean;
    emptyText?: string;
  } = $props();
  let sortKey = $state("");
  let direction = $state<1 | -1>(1);
  let page = $state(1);
  let sorted = $derived(
    sortKey
      ? [...data].sort(
          (a, b) =>
            direction *
            String(a[sortKey] ?? "").localeCompare(
              String(b[sortKey] ?? ""),
              undefined,
              { numeric: true },
            ),
        )
      : data,
  );
  let pages = $derived(Math.ceil(sorted.length / Math.max(1, pageSize)));
  let visible = $derived(
    paginated
      ? sorted.slice(
          (Math.max(1, Math.min(page, pages)) - 1) * pageSize,
          Math.max(1, Math.min(page, pages)) * pageSize,
        )
      : sorted,
  );
  function key(row: DataRow, index: number) {
    return String(row[rowKey] ?? data.indexOf(row) ?? index);
  }
  function sort(column: DataColumn) {
    if (!column.sortable) return;
    direction = sortKey === column.key && direction === 1 ? -1 : 1;
    sortKey = column.key;
  }
  function toggle(id: string) {
    selected = selected.includes(id)
      ? selected.filter((x) => x !== id)
      : [...selected, id];
    onSelectionChange?.(selected);
  }
  function all() {
    const ids = visible.map(key);
    selected = ids.every((id) => selected.includes(id))
      ? selected.filter((id) => !ids.includes(id))
      : [...new Set([...selected, ...ids])];
    onSelectionChange?.(selected);
  }
</script>

<div class="bf-table">
  <div class="bf-table__scroll">
    <table>
      <thead
        ><tr
          >{#if selectable}<th scope="col"
              ><input
                type="checkbox"
                aria-label="Select all visible rows"
                checked={visible.length > 0 &&
                  visible.every((row, i) => selected.includes(key(row, i)))}
                onchange={all}
              /></th
            >{/if}{#each columns as column (column.key)}<th
              scope="col"
              style:width={column.width}
              style:text-align={column.align}
              aria-sort={column.sortable
                ? sortKey === column.key
                  ? direction === 1
                    ? "ascending"
                    : "descending"
                  : "none"
                : undefined}
              >{#if column.sortable}<button
                  type="button"
                  onclick={() => sort(column)}
                  >{column.header}
                  <span aria-hidden="true"
                    >{sortKey === column.key
                      ? direction === 1
                        ? "↑"
                        : "↓"
                      : "↕"}</span
                  ></button
                >{:else}{column.header}{/if}</th
            >{/each}</tr
        ></thead
      ><tbody
        >{#each visible as row, i (key(row, i))}<tr
            >{#if selectable}<td
                ><input
                  type="checkbox"
                  aria-label={`Select row ${i + 1}`}
                  checked={selected.includes(key(row, i))}
                  onchange={() => toggle(key(row, i))}
                /></td
              >{/if}{#each columns as column (column.key)}<td
                style:text-align={column.align}
                >{column.format?.(row[column.key], row) ??
                  String(row[column.key] ?? "—")}</td
              >{/each}</tr
          >{:else}<tr
            ><td
              colspan={columns.length + (selectable ? 1 : 0)}
              class="bf-empty">{emptyText}</td
            ></tr
          >{/each}</tbody
      >
    </table>
  </div>
  {#if paginated && pages > 1}<Pager totalPages={pages} bind:page />{/if}
</div>
