<script lang="ts">
  import { tick } from 'svelte';
  import Chip from '../atoms/Chip.svelte';
  import Icon from '../atoms/Icon.svelte';
  import SelectTrigger from '../atoms/SelectTrigger.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import type { SelectOption, SelectSize } from './selectTypes.js';

  let { options, defaultValue = [], value = $bindable(defaultValue), onValueChange, placeholder = 'Select options', searchable = false, clearable = true, disabled = false, label, error, helperText, size = 'md', class: className = '' }: {
    options: SelectOption[]; defaultValue?: string[]; value?: string[]; onValueChange?: (value: string[]) => void; placeholder?: string; searchable?: boolean;
    clearable?: boolean; disabled?: boolean; label?: string; error?: string | boolean; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let searchInput = $state<HTMLInputElement>();
  let open = $state(false);
  let query = $state('');
  let activeIndex = $state(-1);
  let popupId = $props.id();
  let selected = $derived(options.filter((option) => value.includes(option.value)));
  let filtered = $derived(options.filter((option) => `${option.label} ${option.value}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())));
  function close() { open = false; query = ''; activeIndex = -1; }
  function show() { open = true; activeIndex = Math.max(0, filtered.findIndex((option) => !option.disabled)); void tick().then(() => { if (searchable) searchInput?.focus(); else document.querySelector<HTMLElement>(`#${CSS.escape(popupId)} [role="option"]`)?.focus(); }); }
  function toggle() { if (disabled) return; open ? close() : show(); }
  function change(next: string[]) { value = next; onValueChange?.(next); }
  function choose(option: SelectOption) { if (disabled || option.disabled) return; change(value.includes(option.value) ? value.filter((item) => item !== option.value) : [...value, option.value]); }
  function keydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) { show(); return; }
      const enabled = filtered.map((option, index) => ({ option, index })).filter(({ option }) => !option.disabled);
      if (!enabled.length) return;
      const pos = enabled.findIndex(({ index }) => index === activeIndex);
      activeIndex = enabled[(pos + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length].index;
      if (!searchable) void tick().then(() => document.querySelector<HTMLElement>(`#${CSS.escape(popupId)} [data-index="${activeIndex}"]`)?.focus());
    } else if (event.key === 'Enter' && open && activeIndex >= 0) { event.preventDefault(); const option = filtered[activeIndex]; if (option) choose(option); }
  }
</script>

<div bind:this={root} class={`bf-select-root ${className}`}>
  <SelectTrigger display={selected.length ? `${selected.length} selected` : ''} {placeholder} {label} {error} {helperText} {size} {disabled} {clearable} {open} {popupId} onToggle={toggle} onClear={() => change([])} onkeydown={keydown} />
  {#if selected.length}<div class="bf-select-tags" aria-label="Selected options">{#each selected as option (option.value)}<Chip size="sm" color="neutral" removable disabled={disabled} removeLabel={`Remove ${option.label}`} onRemove={() => choose(option)}>{option.label}</Chip>{/each}</div>{/if}
  {#if open && !disabled}
    <SelectOverlay anchor={root} id={popupId} onClose={close}>
      {#if searchable}<div class="bf-select-overlay__search"><Icon name="Search" size="sm" /><input bind:this={searchInput} bind:value={query} placeholder="Search options" aria-label="Search options" oninput={() => activeIndex = Math.max(0, filtered.findIndex((option) => !option.disabled))} onkeydown={keydown} /></div>{/if}
      <div class="bf-select-overlay__options" role="listbox" aria-multiselectable="true" aria-label={label ?? 'Options'}>
        {#each filtered as option, index (option.value)}
          {#if option.group && (index === 0 || filtered[index - 1].group !== option.group)}<div class="bf-select-overlay__group" role="presentation">{option.group}</div>{/if}
          <button type="button" role="option" data-index={index} aria-selected={value.includes(option.value)} class="bf-select-overlay__option" class:bf-select-overlay__option--active={activeIndex === index} disabled={option.disabled} onclick={() => choose(option)} onpointerenter={() => activeIndex = index} onkeydown={keydown}>
            {#if option.icon}<Icon name={option.icon} size="sm" />{/if}<span class="bf-select-overlay__option-copy"><strong>{option.label}</strong>{#if option.description}<small>{option.description}</small>{/if}</span>{#if value.includes(option.value)}<Icon name="Check" size="sm" />{/if}
          </button>
        {:else}<div class="bf-select-overlay__empty">No options found</div>{/each}
      </div>
    </SelectOverlay>
  {/if}
</div>
