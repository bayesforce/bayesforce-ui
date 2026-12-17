<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  export type AutocompleteItem = { value: string; label?: string; description?: string; group?: string; icon?: IconName; disabled?: boolean };
  let { data, value = $bindable(''), size = 'md', loading = false, error = false, placeholder = 'Search', prefixIcon = 'Search', suffixIcon, clearable = true, nothingFoundLabel = 'No matches found', dropdownOpenedOnFocus = true, filter, highlightMatch = true, waitToSearch = 200, maxDropdownHeight = 260, onValueChange, onSearch, onSelect, disabled = false, class: className = '' }: { data: (string | AutocompleteItem)[]; value?: string; size?: 'sm' | 'md' | 'lg'; loading?: boolean; error?: boolean | string; placeholder?: string; prefixIcon?: IconName; suffixIcon?: IconName; clearable?: boolean; nothingFoundLabel?: string; dropdownOpenedOnFocus?: boolean; filter?: (query: string, item: AutocompleteItem) => boolean; highlightMatch?: boolean; waitToSearch?: number; maxDropdownHeight?: number | string; onValueChange?: (value: string) => void; onSearch?: (value: string) => void; onSelect?: (item: AutocompleteItem) => void; disabled?: boolean; class?: string } = $props();
  let root: HTMLDivElement;
  let listId = $state<string>();
  let open = $state(false);
  let active = $state(0);
  let normalized = $derived(data.map((item) => typeof item === 'string' ? { value: item, label: item } : item));
  let matches = $derived(normalized.filter((item) => filter ? filter(value, item) : `${item.label ?? item.value} ${item.description ?? ''}`.toLowerCase().includes(value.toLowerCase())));
  function labelParts(label: string) {
    const index = highlightMatch && value ? label.toLowerCase().indexOf(value.toLowerCase()) : -1;
    return index < 0 ? [label, '', ''] : [label.slice(0, index), label.slice(index, index + value.length), label.slice(index + value.length)];
  }
  onMount(() => { listId = `bf-autocomplete-${crypto.randomUUID()}`; const outside = (event: PointerEvent) => { if (!root?.contains(event.target as Node)) open = false; }; document.addEventListener('pointerdown', outside); return () => document.removeEventListener('pointerdown', outside); });
  $effect(() => { const query = value; if (!onSearch) return; const timer = setTimeout(() => onSearch?.(query), waitToSearch); return () => clearTimeout(timer); });
  function select(item: AutocompleteItem) { if (item.disabled) return; value = item.value; onValueChange?.(value); onSelect?.(item); open = false; }
  function key(event: KeyboardEvent) { if (event.key === 'ArrowDown') { event.preventDefault(); open = true; active = Math.min(matches.length - 1, active + 1); } else if (event.key === 'ArrowUp') { event.preventDefault(); active = Math.max(0, active - 1); } else if (event.key === 'Enter' && open && matches[active]) { event.preventDefault(); select(matches[active]); } else if (event.key === 'Escape') open = false; }
</script>
<div bind:this={root} class={`bf-autocomplete ${className}`}>
  <div class={`bf-input-shell bf-input-shell--${size}`} data-error={Boolean(error)} data-disabled={disabled}>
    {#if prefixIcon}<span class="bf-input-affix"><Icon name={prefixIcon} size={16} /></span>{/if}
    <input class="bf-input" role="combobox" aria-label={placeholder} aria-autocomplete="list" aria-controls={listId} aria-activedescendant={open && matches[active] ? `${listId}-option-${active}` : undefined} aria-expanded={open} type="text" {placeholder} {disabled} bind:value onfocus={() => open = dropdownOpenedOnFocus} oninput={(event) => { value = event.currentTarget.value; onValueChange?.(value); open = true; active = 0; }} onkeydown={key} />
    {#if loading}<span class="spinner"><Icon name="Loading" size={16} /></span>{:else if clearable && value}<button class="bf-input-action" type="button" aria-label="Clear selection" onclick={() => { value = ''; onValueChange?.(''); open = true; }}><Icon name="Close" size={14} /></button>{:else if suffixIcon}<Icon name={suffixIcon} size={16} />{/if}
  </div>
  {#if open && !disabled}<div class="menu" role="listbox" id={listId} style:max-height={typeof maxDropdownHeight === 'number' ? `${maxDropdownHeight}px` : maxDropdownHeight}>
    {#each matches as item, index}{#if item.group && (index === 0 || matches[index - 1].group !== item.group)}<p class="group">{item.group}</p>{/if}<button id={`${listId}-option-${index}`} class:active={index === active} type="button" role="option" aria-selected={index === active} disabled={item.disabled} onclick={() => select(item)}>{#if item.icon}<Icon name={item.icon} size={16} />{/if}<span><strong>{labelParts(item.label ?? item.value)[0]}{#if labelParts(item.label ?? item.value)[1]}<mark>{labelParts(item.label ?? item.value)[1]}</mark>{/if}{labelParts(item.label ?? item.value)[2]}</strong>{#if item.description}<small>{item.description}</small>{/if}</span></button>{:else}<p class="empty">{nothingFoundLabel}</p>{/each}
  </div>{/if}
</div>
<style>.bf-autocomplete { position: relative; width: min(100%, 360px); }.menu { position: absolute; z-index: 20; top: calc(100% + 5px); right: 0; left: 0; overflow-y: auto; padding: .3rem; border: 1px solid #d9ded9; border-radius: 8px; background: white; box-shadow: 0 8px 24px #20212418; }.menu button { display: flex; align-items: center; gap: .6rem; width: 100%; padding: .55rem .65rem; border: 0; border-radius: 5px; background: transparent; color: #303832; text-align: left; cursor: pointer; font: 500 .82rem var(--bf-font-body,sans-serif); }.menu button.active,.menu button:hover { background: #f1f3f1; }.menu button:disabled { opacity: .5; cursor: not-allowed; }.menu button span { display: grid; gap: .1rem; }.menu button mark { background: transparent; color: #263e2d; font-weight: 800; }.group { margin: .4rem .65rem .2rem; color: #737b75; font: 700 .65rem var(--bf-font-body,sans-serif); text-transform: uppercase; letter-spacing: .06em; }.menu small,.empty { color: #737b75; font-size: .72rem; }.empty { padding: .7rem; }.spinner { display: inline-flex; animation: spin 1s linear infinite; }@keyframes spin { to { transform: rotate(360deg); } }</style>
