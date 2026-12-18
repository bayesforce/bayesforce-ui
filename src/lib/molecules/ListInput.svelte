<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import type { SelectSize } from './selectTypes.js';

  export type ListInputItem = { id: string; value: string };
  let { defaultValue = [], value = $bindable<string[] | ListInputItem[]>(defaultValue), onValueChange, placeholder = 'Add an item', addButtonLabel = 'Add item', maxItems, canReorder = true, canDragAndDrop = true, showReorderButtons = true, disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    defaultValue?: string[] | ListInputItem[]; value?: string[] | ListInputItem[]; onValueChange?: (items: string[]) => void;
    placeholder?: string; addButtonLabel?: string; maxItems?: number; canReorder?: boolean; canDragAndDrop?: boolean; showReorderButtons?: boolean;
    disabled?: boolean; error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let items = $derived(value.map((item) => typeof item === 'string' ? item : item.value));
  let draft = $state('');
  let editing = $state<number | null>(null);
  let editDraft = $state('');
  let dragging = $state<number | null>(null);
  let over = $state<number | null>(null);
  let inputId = $props.id();
  function update(next: string[]) { value = next; onValueChange?.(next); }
  function add(event?: SubmitEvent) { event?.preventDefault(); const next = draft.trim(); if (disabled || !next || maxItems !== undefined && items.length >= maxItems) return; update([...items, next]); draft = ''; }
  function remove(index: number) { if (disabled) return; update(items.filter((_, current) => current !== index)); if (editing === index) editing = null; }
  function move(from: number, to: number) { if (disabled || !canReorder || from === to || to < 0 || to >= items.length) return; const next = [...items]; const [item] = next.splice(from, 1); next.splice(to, 0, item); update(next); }
  function startEdit(index: number) { if (disabled) return; editing = index; editDraft = items[index]; }
  function save(index: number) { const text = editDraft.trim(); if (text) { const next = [...items]; next[index] = text; update(next); } else remove(index); editing = null; }
  function startDrag(event: DragEvent, index: number) { if (disabled || !canReorder || !canDragAndDrop) return; dragging = index; event.dataTransfer?.setData('text/plain', String(index)); if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'; }
  function drop(event: DragEvent, index: number) { event.preventDefault(); if (dragging !== null) move(dragging, index); dragging = null; over = null; }
</script>

<div class={`bf-listinput bf-listinput--${size} ${className}`}>
  {#if label}<label class="bf-select-field__label" for={inputId}>{label}</label>{/if}
  <ul class="bf-listinput__items">
    {#each items as item, index (index)}
      <li class="bf-listinput__row" class:bf-listinput__row--over={over === index} draggable={!disabled && canReorder && canDragAndDrop} ondragstart={(event) => startDrag(event, index)} ondragover={(event) => { if (dragging !== null) { event.preventDefault(); over = index; } }} ondragleave={() => over = null} ondrop={(event) => drop(event, index)} ondragend={() => { dragging = null; over = null; }}>
        {#if canReorder && canDragAndDrop && !disabled}<span class="bf-listinput__handle" aria-hidden="true">⋮⋮</span>{/if}
        {#if editing === index}
          <input type="text" bind:value={editDraft} aria-label={`Edit item ${index + 1}`} onkeydown={(event) => { if (event.key === 'Enter') save(index); if (event.key === 'Escape') editing = null; }} />
          <button type="button" aria-label={`Save item ${index + 1}`} onclick={() => save(index)}><Icon name="Check" size="sm" /></button>
          <button type="button" aria-label="Cancel editing" onclick={() => editing = null}><Icon name="Close" size="sm" /></button>
        {:else}
          <span class="bf-listinput__text">{item}</span>
          {#if !disabled}
            <button type="button" aria-label={`Edit item ${index + 1}`} onclick={() => startEdit(index)}><Icon name="Edit" size="sm" /></button>
            {#if canReorder && showReorderButtons}<button type="button" aria-label={`Move item ${index + 1} up`} disabled={index === 0} onclick={() => move(index, index - 1)}><Icon name="ArrowUp" size="sm" /></button><button type="button" aria-label={`Move item ${index + 1} down`} disabled={index === items.length - 1} onclick={() => move(index, index + 1)}><Icon name="ArrowDown" size="sm" /></button>{/if}
            <button type="button" aria-label={`Remove item ${index + 1}`} onclick={() => remove(index)}><Icon name="Close" size="sm" /></button>
          {/if}
        {/if}
      </li>
    {/each}
  </ul>
  {#if !disabled && (maxItems === undefined || items.length < maxItems)}<form class="bf-listinput__add" onsubmit={add}><input id={inputId} type="text" bind:value={draft} {placeholder} /><button type="submit" disabled={!draft.trim()}><Icon name="Add" size="sm" />{addButtonLabel}</button></form>{/if}
  {#if error && typeof error === 'string'}<p class="bf-select-field__error">{error}</p>{:else if helperText}<p class="bf-select-field__help">{helperText}</p>{/if}
</div>
