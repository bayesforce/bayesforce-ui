<script lang="ts">
  import { tick } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import SelectTrigger from '../atoms/SelectTrigger.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  import type { SelectOption, SelectSize } from './selectTypes.js';

  let { options, defaultValue = '', value = $bindable(defaultValue), onValueChange, placeholder = 'Select an option', searchable = false, clearable = false, disabled = false, prefixIcon, label, error, helperText, size = 'md', class: className = '' }: {
    options: SelectOption[]; defaultValue?: string; value?: string; onValueChange?: (value: string) => void; placeholder?: string; searchable?: boolean;
    clearable?: boolean; disabled?: boolean; prefixIcon?: IconName; label?: string; error?: string | boolean; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let searchInput = $state<HTMLInputElement>();
  let open = $state(false);
  let query = $state('');
  let activeIndex = $state(-1);
  let popupId = $props.id();
  let selected = $derived(options.find((option) => option.value === value));
  let filtered = $derived(options.filter((option) => option.label.toLocaleLowerCase().includes(query.toLocaleLowerCase())));
  function close() { open = false; query = ''; activeIndex = -1; }
  function toggle() { if (disabled) return; open ? close() : show(); }
  function show() {
    open = true;
    activeIndex = Math.max(0, filtered.findIndex((option) => !option.disabled));
    void tick().then(() => searchable ? searchInput?.focus() : document.querySelector<HTMLElement>(`#${CSS.escape(popupId)} [role="option"]`)?.focus());
  }
  function choose(option: SelectOption) { if (option.disabled) return; value = option.value; onValueChange?.(value); close(); root?.querySelector<HTMLElement>('.bf-select-trigger__main')?.focus(); }
  function clear() { value = ''; onValueChange?.(value); }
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
  <SelectTrigger display={selected?.label} {placeholder} {prefixIcon} {label} {error} {helperText} {size} {disabled} {clearable} {open} {popupId} onToggle={toggle} onClear={clear} onkeydown={keydown} />
  {#if open && !disabled}
    <SelectOverlay anchor={root} id={popupId} onClose={close}>
      {#if searchable}<div class="bf-select-overlay__search"><Icon name="Search" size="sm" /><input bind:this={searchInput} bind:value={query} placeholder="Search options" aria-label="Search options" oninput={() => activeIndex = Math.max(0, filtered.findIndex((option) => !option.disabled))} onkeydown={keydown} /></div>{/if}
      <div class="bf-select-overlay__options" role="listbox" aria-label={label ?? 'Options'}>
        {#each filtered as option, index (option.value)}
          {#if option.group && (index === 0 || filtered[index - 1].group !== option.group)}<div class="bf-select-overlay__group" role="presentation">{option.group}</div>{/if}
          <button type="button" role="option" data-index={index} aria-selected={option.value === value} class="bf-select-overlay__option" class:bf-select-overlay__option--active={activeIndex === index} disabled={option.disabled} onclick={() => choose(option)} onpointerenter={() => activeIndex = index} onkeydown={keydown}>
            {#if option.icon}<Icon name={option.icon} size="sm" />{/if}<span class="bf-select-overlay__option-copy"><strong>{option.label}</strong>{#if option.description}<small>{option.description}</small>{/if}</span>{#if option.value === value}<Icon name="Check" size="sm" />{/if}
          </button>
        {:else}<div class="bf-select-overlay__empty">No options found</div>{/each}
      </div>
    </SelectOverlay>
  {/if}
</div>
