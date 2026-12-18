<script lang="ts">
  import { onMount } from 'svelte';
  import Chip from '../atoms/Chip.svelte';
  let { value = $bindable<string[]>([]), suggestions = [], placeholder = 'Add tag', canAddNew = true, maxTags, size = 'md', disabled = false, error = false, readOnly = false, onValueChange, onChange, class: className = '' }: { value?: string[]; suggestions?: string[]; placeholder?: string; canAddNew?: boolean; maxTags?: number; size?: 'sm' | 'md' | 'lg'; disabled?: boolean; error?: boolean | string; readOnly?: boolean; onValueChange?: (tags: string[]) => void; onChange?: (tags: string[]) => void; class?: string } = $props();
  let root: HTMLDivElement;
  let input: HTMLInputElement;
  let query = $state('');
  let open = $state(false);
  let active = $state(0);
  let matches = $derived(suggestions.filter((item) => !value.includes(item) && item.toLowerCase().includes(query.toLowerCase())));
  onMount(() => { const outside = (event: PointerEvent) => { if (!root?.contains(event.target as Node)) open = false; }; document.addEventListener('pointerdown', outside); return () => document.removeEventListener('pointerdown', outside); });
  function add(tag: string) { const clean = tag.trim(); if (!clean || value.includes(clean) || (maxTags !== undefined && value.length >= maxTags) || (!canAddNew && !suggestions.includes(clean))) return; value = [...value, clean]; onValueChange?.(value); onChange?.(value); query = ''; open = false; input?.focus(); }
  function remove(tag: string) { if (disabled || readOnly) return; value = value.filter((item) => item !== tag); onValueChange?.(value); onChange?.(value); }
  function key(event: KeyboardEvent) { if (event.key === 'Enter' || event.key === ',') { event.preventDefault(); add(open && matches[active] ? matches[active] : query); } else if (event.key === 'Backspace' && !query && value.length) remove(value[value.length - 1]); else if (event.key === 'ArrowDown') { open = true; active = Math.min(matches.length - 1, active + 1); } else if (event.key === 'Escape') open = false; }
</script>
<div bind:this={root} class={`bf-tags bf-input-shell bf-input-shell--${size} ${className}`} data-error={Boolean(error)} data-disabled={disabled}>
  {#each value as tag (tag)}<Chip color="neutral" size="sm" removable={!readOnly && !disabled} removeLabel={`Remove ${tag}`} onRemove={() => remove(tag)}>{tag}</Chip>{/each}
  <input bind:this={input} class="bf-input" type="text" {placeholder} {disabled} readonly={readOnly || (maxTags !== undefined && value.length >= maxTags)} value={query} oninput={(event) => { query = event.currentTarget.value; open = true; active = 0; }} onfocus={() => open = true} onkeydown={key} aria-label="Add tag" />
  {#if open && matches.length && !disabled && !readOnly}<div class="suggestions" role="listbox">{#each matches as item, index}<button class:active={index === active} role="option" aria-selected={index === active} type="button" onclick={() => add(item)}>{item}</button>{/each}</div>{/if}
</div>
<style>.bf-tags { position: relative; flex-wrap: wrap; width: min(100%, 440px); padding-block: .3rem; }.bf-tags > .bf-input { flex: 1 1 100px; width: auto; min-height: 26px; padding: 0; }.suggestions { position: absolute; z-index: 20; top: calc(100% + 5px); left: 0; width: 100%; max-height: 180px; overflow-y: auto; padding: .3rem; border: 1px solid #d9ded9; border-radius: 8px; background: white; box-shadow: 0 8px 24px #20212418; }.suggestions button { display: block; width: 100%; padding: .5rem; border: 0; border-radius: 5px; background: transparent; color: #303832; text-align: left; cursor: pointer; font: 500 .82rem var(--bf-font-body,sans-serif); }.suggestions button:hover,.suggestions button.active { background: #f1f3f1; }</style>
