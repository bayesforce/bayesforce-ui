<script lang="ts">
  import { tick } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  import SelectTrigger from '../atoms/SelectTrigger.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import type { SelectSize } from './selectTypes.js';

  export type CascaderOption = { value: string; label: string; disabled?: boolean; icon?: IconName; children?: CascaderOption[] };
  let { options, defaultValue = [], value = $bindable(defaultValue), onValueChange, placeholder = 'Select a path', expandTrigger = 'click', changeOnSelect = false, clearable = true, disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    options: CascaderOption[]; defaultValue?: string[]; value?: string[]; onValueChange?: (path: string[], selectedOptions: CascaderOption[]) => void;
    placeholder?: string; expandTrigger?: 'click' | 'hover'; changeOnSelect?: boolean; clearable?: boolean; disabled?: boolean;
    error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let open = $state(false);
  let navPath = $state<string[]>([]);
  let popupId = $props.id();

  function selectedOptions(path: string[]) {
    const selected: CascaderOption[] = [];
    let current = options;
    for (const entry of path) {
      const item = current.find((option) => option.value === entry);
      if (!item) break;
      selected.push(item);
      current = item.children ?? [];
    }
    return selected;
  }
  function buildColumns(path: string[]) {
    const result = [options];
    let current = options;
    for (const entry of path) {
      const item = current.find((option) => option.value === entry);
      if (!item?.children?.length) break;
      result.push(item.children);
      current = item.children;
    }
    return result;
  }
  let columns = $derived(buildColumns(navPath));
  let display = $derived(selectedOptions(value).map((item) => item.label).join(' / '));
  function close() { open = false; }
  function show() { navPath = [...value]; open = true; void tick().then(() => document.querySelector<HTMLElement>(`#${CSS.escape(popupId)} button:not(:disabled)`)?.focus()); }
  function toggle() { if (disabled) return; open ? close() : show(); }
  function choose(option: CascaderOption, level: number) {
    if (disabled || option.disabled) return;
    const next = [...navPath.slice(0, level), option.value];
    navPath = next;
    if (!option.children?.length || changeOnSelect) { value = next; onValueChange?.(next, selectedOptions(next)); }
    if (!option.children?.length) { close(); root?.querySelector<HTMLElement>('.bf-select-trigger__main')?.focus(); }
  }
  function keydown(event: KeyboardEvent, option: CascaderOption, level: number, index: number) {
    const current = columns[level];
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      let next = index;
      do { next = (next + direction + current.length) % current.length; } while (current[next].disabled && next !== index);
      document.querySelector<HTMLElement>(`#${CSS.escape(popupId)} [data-level="${level}"][data-index="${next}"]`)?.focus();
    } else if (event.key === 'ArrowRight' && option.children?.length) {
      event.preventDefault(); choose(option, level);
      void tick().then(() => document.querySelector<HTMLElement>(`#${CSS.escape(popupId)} [data-level="${level + 1}"]:not(:disabled)`)?.focus());
    } else if (event.key === 'ArrowLeft' && level > 0) {
      event.preventDefault();
      document.querySelector<HTMLElement>(`#${CSS.escape(popupId)} [data-level="${level - 1}"][data-index="${columns[level - 1].findIndex((item) => item.value === navPath[level - 1])}"]`)?.focus();
    }
  }
</script>

<div bind:this={root} class={`bf-select-root ${className}`}>
  <SelectTrigger {display} {placeholder} {label} {error} {helperText} {size} {disabled} {clearable} {open} {popupId} popupRole="dialog" onToggle={toggle} onClear={() => { value = []; navPath = []; onValueChange?.([], []); }} onkeydown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); show(); } }} />
  {#if open && !disabled}
    <SelectOverlay anchor={root} id={popupId} role="dialog" ariaLabel="Choose a path" onClose={close} class="bf-cascader-overlay">
      <div class="bf-cascader__columns">
        {#each columns as column, level (level)}
          <div class="bf-cascader__column" role="listbox" aria-label={`Level ${level + 1}`}>
            {#each column as option, index (option.value)}
              <button type="button" class="bf-cascader__option" class:bf-cascader__option--active={navPath[level] === option.value} data-level={level} data-index={index} role="option" aria-selected={navPath[level] === option.value} disabled={option.disabled} onclick={() => choose(option, level)} onpointerenter={() => { if (expandTrigger === 'hover' && option.children?.length && !option.disabled) navPath = [...navPath.slice(0, level), option.value]; }} onkeydown={(event) => keydown(event, option, level, index)}>
                {#if option.icon}<Icon name={option.icon} size="sm" />{/if}<span>{option.label}</span>{#if option.children?.length}<Icon name="ChevronRight" size="xs" />{:else if value[level] === option.value}<Icon name="Check" size="xs" />{/if}
              </button>
            {/each}
          </div>
        {/each}
      </div>
    </SelectOverlay>
  {/if}
</div>
