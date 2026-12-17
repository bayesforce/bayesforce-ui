<script lang="ts">
  import Icon from "../atoms/Icon.svelte";
  export type SortableItem = {
    id: string;
    label: string;
    description?: string;
  };
  let {
    items = $bindable<SortableItem[]>([]),
    onChange,
    disabled = false,
  }: {
    items?: SortableItem[];
    onChange?: (items: SortableItem[]) => void;
    disabled?: boolean;
  } = $props();
  let dragging = $state<string | null>(null);
  function move(from: number, to: number) {
    if (disabled || from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    next.splice(to, 0, next.splice(from, 1)[0]);
    items = next;
    onChange?.(next);
  }
</script>

<ol class="bf-sortable-list" aria-label="Sortable items">
  {#each items as item, index (item.id)}<li
      draggable={!disabled}
      ondragstart={(e) => {
        dragging = item.id;
        e.dataTransfer?.setData("text/plain", item.id);
      }}
      ondragover={(e) => e.preventDefault()}
      ondrop={(e) => {
        e.preventDefault();
        const from = items.findIndex((x) => x.id === dragging);
        if (from >= 0) move(from, index);
        dragging = null;
      }}
      ondragend={() => (dragging = null)}
    >
      <span class="bf-sortable-list__grip" aria-hidden="true">⋮⋮</span>
      <div>
        <strong>{item.label}</strong>{#if item.description}<small
            >{item.description}</small
          >{/if}
      </div>
      <div class="bf-sortable-list__actions">
        <button
          type="button"
          aria-label={`Move ${item.label} up`}
          disabled={disabled || index === 0}
          onclick={() => move(index, index - 1)}
          ><Icon name="ArrowUp" size="sm" /></button
        ><button
          type="button"
          aria-label={`Move ${item.label} down`}
          disabled={disabled || index === items.length - 1}
          onclick={() => move(index, index + 1)}
          ><Icon name="ArrowDown" size="sm" /></button
        >
      </div>
    </li>{/each}
</ol>
