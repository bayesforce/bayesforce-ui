<script lang="ts">
  import Icon from "../atoms/Icon.svelte";
  import Badge from "../atoms/Badge.svelte";
  export type SortableItem = {
    id: string;
    label: string;
    description?: string;
    priority?: 'high' | 'medium' | 'low';
  };
  let {
    items = $bindable<SortableItem[]>([]),
    onItemsChange,
    onChange,
    disabled = false,
    removable = false,
    onRemove,
    class: className = '',
  }: {
    items?: SortableItem[];
    onItemsChange?: (items: SortableItem[]) => void;
    onChange?: (items: SortableItem[]) => void;
    disabled?: boolean;
    removable?: boolean;
    onRemove?: (item: SortableItem) => void;
    class?: string;
  } = $props();
  let dragging = $state<string | null>(null);
  function remove(item: SortableItem) { if (disabled) return; items = items.filter((entry) => entry.id !== item.id); onItemsChange?.(items); onChange?.(items); onRemove?.(item); }
  function move(from: number, to: number) {
    if (disabled || from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    next.splice(to, 0, next.splice(from, 1)[0]);
    items = next;
    onItemsChange?.(next);
    onChange?.(next);
  }
</script>

<ol class={`bf-sortable-list ${className}`} aria-label="Sortable items">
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
      <span class="bf-sortable-list__grip" aria-hidden="true"><Icon name="MenuAlt" size="sm" /></span>
      <div>
        <strong>{item.label}</strong>{#if item.description}<small
            >{item.description}</small
          >{/if}
      </div>
      {#if item.priority}<Badge color={item.priority === "high" ? "danger" : item.priority === "medium" ? "warning" : "neutral"} size="sm">{item.priority}</Badge>{/if}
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
        {#if removable}<button type="button" aria-label={`Remove ${item.label}`} disabled={disabled} onclick={() => remove(item)}><Icon name="Close" size="sm" /></button>{/if}
      </div>
    </li>{/each}
</ol>
