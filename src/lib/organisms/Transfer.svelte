<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  export type TransferItem = { id: string; label: string; description?: string; tag?: string; disabled?: boolean };
  let { items = [], value = $bindable<string[]>([]), onValueChange, onChange, sourceTitle = 'Available', targetTitle = 'Selected', showSearch = true, showSelectAllButtons = true, enableDragAndDrop = true, disabled = false, class: className = '' }: {
    items?: TransferItem[]; value?: string[]; onValueChange?: (value: string[]) => void; onChange?: (value: string[], direction: 'left' | 'right', moved: string[]) => void;
    sourceTitle?: string; targetTitle?: string; showSearch?: boolean; showSelectAllButtons?: boolean; enableDragAndDrop?: boolean; disabled?: boolean; class?: string;
  } = $props();
  let sourceQuery = $state(''); let targetQuery = $state(''); let marked = $state<string[]>([]);
  let source = $derived(items.filter((item) => !value.includes(item.id) && item.label.toLowerCase().includes(sourceQuery.toLowerCase())));
  let target = $derived(value.map((id) => items.find((item) => item.id === id)).filter((item): item is TransferItem => !!item && item.label.toLowerCase().includes(targetQuery.toLowerCase())));
  function change(ids: string[], toRight: boolean) {
    const moved = ids.filter((id) => items.some((item) => item.id === id && !item.disabled));
    if (!moved.length || disabled) return;
    value = toRight ? [...new Set([...value, ...moved])] : value.filter((id) => !moved.includes(id));
    marked = marked.filter((id) => !moved.includes(id));
    onValueChange?.(value);
    onChange?.(value, toRight ? 'right' : 'left', moved);
  }
  function toggle(id: string) { marked = marked.includes(id) ? marked.filter((x) => x !== id) : [...marked, id]; }
  function drop(event: DragEvent, toRight: boolean) {
    event.preventDefault();
    const id = event.dataTransfer?.getData('text/plain');
    if (id) change([id], toRight);
  }
  function start(event: DragEvent, id: string) { event.dataTransfer?.setData('text/plain', id); }
</script>
<div class={`bf-transfer ${className}`} aria-disabled={disabled}>
  <section role="group" ondragover={(event) => { if (enableDragAndDrop) event.preventDefault(); }} ondrop={(event) => { if (enableDragAndDrop) drop(event, false); }}><header><h3>{sourceTitle}</h3><span>{source.length}</span></header>
    {#if showSearch}<label class="bf-transfer__search"><Icon name="Search" size="xs" /><input aria-label={`Search ${sourceTitle}`} placeholder="Search" bind:value={sourceQuery} {disabled} /></label>{/if}
    <div class="bf-transfer__list">{#each source as item (item.id)}<label draggable={enableDragAndDrop && !disabled && !item.disabled} ondragstart={(event) => start(event, item.id)}><input type="checkbox" checked={marked.includes(item.id)} disabled={disabled || item.disabled} onchange={() => toggle(item.id)} /><span><strong>{item.label}</strong>{#if item.description}<small>{item.description}</small>{/if}</span>{#if item.tag}<em>{item.tag}</em>{/if}</label>{:else}<p class="bf-empty">No available items</p>{/each}</div>
  </section>
  <div class="bf-transfer__actions"><button type="button" aria-label="Add selected" disabled={disabled || !marked.some((id) => source.some((item) => item.id === id))} onclick={() => change(marked, true)}><Icon name="ArrowRight" size="sm" /></button><button type="button" aria-label="Remove selected" disabled={disabled || !marked.some((id) => target.some((item) => item.id === id))} onclick={() => change(marked, false)}><Icon name="ArrowLeft" size="sm" /></button>{#if showSelectAllButtons}<button type="button" aria-label="Add all visible" disabled={disabled || !source.some((item) => !item.disabled)} onclick={() => change(source.map((item) => item.id), true)}>»</button><button type="button" aria-label="Remove all visible" disabled={disabled || !target.some((item) => !item.disabled)} onclick={() => change(target.map((item) => item.id), false)}>«</button>{/if}</div>
  <section role="group" ondragover={(event) => { if (enableDragAndDrop) event.preventDefault(); }} ondrop={(event) => { if (enableDragAndDrop) drop(event, true); }}><header><h3>{targetTitle}</h3><span>{target.length}</span></header>
    {#if showSearch}<label class="bf-transfer__search"><Icon name="Search" size="xs" /><input aria-label={`Search ${targetTitle}`} placeholder="Search" bind:value={targetQuery} {disabled} /></label>{/if}
    <div class="bf-transfer__list">{#each target as item (item.id)}<label draggable={enableDragAndDrop && !disabled && !item.disabled} ondragstart={(event) => start(event, item.id)}><input type="checkbox" checked={marked.includes(item.id)} disabled={disabled || item.disabled} onchange={() => toggle(item.id)} /><span><strong>{item.label}</strong>{#if item.description}<small>{item.description}</small>{/if}</span>{#if item.tag}<em>{item.tag}</em>{/if}</label>{:else}<p class="bf-empty">No selected items</p>{/each}</div>
  </section>
</div>
