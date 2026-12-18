<script lang="ts">
  import { tick } from 'svelte';
  import Avatar from '../atoms/Avatar.svelte';
  import Icon from '../atoms/Icon.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  import type { SelectSize } from './selectTypes.js';

  export type MentionOption = { value: string; label: string; avatar?: string; sublabel?: string; icon?: IconName; disabled?: boolean };
  let { options, defaultValue = '', value = $bindable(defaultValue), onValueChange, onSelectMention, prefix = '@', placeholder = 'Type @ to mention someone', rows = 3, disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    options: MentionOption[]; defaultValue?: string; value?: string; onValueChange?: (text: string) => void; onSelectMention?: (option: MentionOption) => void;
    prefix?: string | string[]; placeholder?: string; rows?: number; disabled?: boolean; error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let input = $state<HTMLTextAreaElement>();
  let open = $state(false);
  let query = $state('');
  let trigger = $state('@');
  let start = $state(-1);
  let activeIndex = $state(0);
  let popupId = $props.id();
  let suggestionsId = `${popupId}-suggestions`;
  let filtered = $derived(options.filter((option) => `${option.label} ${option.value}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())));
  function locate(text: string, cursor: number) {
    const before = text.slice(0, cursor);
    const prefixes = (Array.isArray(prefix) ? prefix : [prefix]).filter(Boolean);
    let found: { start: number; prefix: string; query: string } | undefined;
    for (const candidate of prefixes) {
      const at = before.lastIndexOf(candidate);
      if (at < 0 || at && !/\s/.test(before[at - 1])) continue;
      const next = before.slice(at + candidate.length);
      if (/\s/.test(next)) continue;
      if (!found || at > found.start) found = { start: at, prefix: candidate, query: next };
    }
    return found;
  }
  function inputChanged(event: Event) {
    const node = event.currentTarget as HTMLTextAreaElement;
    value = node.value;
    onValueChange?.(value);
    const found = locate(value, node.selectionStart);
    open = !!found;
    if (found) { start = found.start; trigger = found.prefix; query = found.query; activeIndex = Math.max(0, filtered.findIndex((option) => !option.disabled)); }
  }
  function choose(option: MentionOption) {
    if (disabled || option.disabled || !input || start < 0) return;
    const cursor = input.selectionStart;
    const replacement = `${trigger}${option.value} `;
    value = value.slice(0, start) + replacement + value.slice(cursor);
    onValueChange?.(value);
    onSelectMention?.(option);
    open = false;
    const nextCursor = start + replacement.length;
    void tick().then(() => { input?.focus(); input?.setSelectionRange(nextCursor, nextCursor); });
  }
  function keydown(event: KeyboardEvent) {
    if (!open) return;
    const enabled = filtered.map((option, index) => ({ option, index })).filter(({ option }) => !option.disabled);
    if (event.key === 'Escape') { event.preventDefault(); open = false; return; }
    if (!enabled.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const current = enabled.findIndex(({ index }) => index === activeIndex);
      activeIndex = enabled[(current + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length].index;
    } else if (event.key === 'Enter' || event.key === 'Tab') {
      event.preventDefault();
      choose(filtered[activeIndex]);
    }
  }
</script>

<div bind:this={root} class={`bf-mentions bf-mentions--${size} ${className}`}>
  {#if label}<label for={popupId} class="bf-select-field__label">{label}</label>{/if}
  <textarea id={popupId} bind:this={input} {rows} {placeholder} {disabled} value={value} aria-invalid={!!error} aria-autocomplete="list" aria-controls={open ? suggestionsId : undefined} oninput={inputChanged} onkeydown={keydown}></textarea>
  {#if error && typeof error === 'string'}<p class="bf-select-field__error">{error}</p>{:else if helperText}<p class="bf-select-field__help">{helperText}</p>{/if}
  {#if open && !disabled && root}
    <SelectOverlay anchor={root} id={suggestionsId} onClose={() => open = false} class="bf-mentions-overlay">
      <div role="listbox" aria-label="Mention suggestions" class="bf-select-overlay__options">
        {#each filtered as option, index (option.value)}
          <button type="button" role="option" aria-selected={activeIndex === index} class="bf-select-overlay__option" class:bf-select-overlay__option--active={activeIndex === index} disabled={option.disabled} onpointerdown={(event) => event.preventDefault()} onpointerenter={() => activeIndex = index} onclick={() => choose(option)}>
            {#if option.avatar}<Avatar name={option.label} src={option.avatar} size="sm" />{:else if option.icon}<Icon name={option.icon} size="sm" />{/if}
            <span class="bf-select-overlay__option-copy"><strong>{option.label}</strong>{#if option.sublabel}<small>{option.sublabel}</small>{/if}</span>
          </button>
        {:else}<div class="bf-select-overlay__empty">No matching people</div>{/each}
      </div>
    </SelectOverlay>
  {/if}
</div>
