<script lang="ts">
  import { tick } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import SelectTrigger from '../atoms/SelectTrigger.svelte';
  import Tree, { type TreeNode } from './Tree.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  import type { SelectSize } from './selectTypes.js';

  export type TreeSelectOption = { value: string; label: string; disabled?: boolean; icon?: IconName; children?: TreeSelectOption[] };
  let { options, treeCheckable = false, defaultValue = treeCheckable ? [] : '', value = $bindable(defaultValue), onValueChange, placeholder = 'Select from tree', onlyLeafSelectable = false, searchable = false, clearable = true, disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    options: TreeSelectOption[]; treeCheckable?: boolean; defaultValue?: string | string[]; value?: string | string[];
    onValueChange?: (value: string | string[], selectedNodes: TreeSelectOption[]) => void; placeholder?: string; onlyLeafSelectable?: boolean;
    searchable?: boolean; clearable?: boolean; disabled?: boolean; error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let searchInput = $state<HTMLInputElement>();
  let open = $state(false);
  let query = $state('');
  let expanded = $state<(string | number)[]>([]);
  let popupId = $props.id();
  let selected = $derived(Array.isArray(value) ? value : value ? [value] : []);
  function allNodes(nodes: TreeSelectOption[]): TreeSelectOption[] { return nodes.flatMap((node) => [node, ...allNodes(node.children ?? [])]); }
  let labels = $derived(allNodes(options).filter((node) => selected.includes(node.value)).map((node) => node.label));
  function filter(nodes: TreeSelectOption[]): TreeSelectOption[] {
    if (!query) return nodes;
    return nodes.flatMap((node) => {
      const children = filter(node.children ?? []);
      return node.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()) || children.length ? [{ ...node, children }] : [];
    });
  }
  let filtered = $derived(filter(options));
  function toTree(nodes: TreeSelectOption[]): TreeNode[] { return nodes.map((node) => ({ id: node.value, label: node.label, icon: node.icon, disabled: node.disabled, children: node.children ? toTree(node.children) : undefined })); }
  let treeData = $derived(toTree(filtered));
  $effect(() => {
    if (!query) return;
    function branches(nodes: TreeSelectOption[]): string[] { return nodes.flatMap((node) => node.children?.length ? [node.value, ...branches(node.children)] : []); }
    expanded = branches(filtered);
  });
  function close() { open = false; query = ''; }
  function toggle() { if (disabled) return; open ? close() : (open = true); if (open && searchable) void tick().then(() => searchInput?.focus()); }
  function change(keys: (string | number)[]) {
    const next = treeCheckable ? keys.map(String) : String(keys.at(-1) ?? '');
    value = next;
    onValueChange?.(next, allNodes(options).filter((node) => (Array.isArray(next) ? next : [next]).includes(node.value)));
    if (!treeCheckable) { close(); root?.querySelector<HTMLElement>('.bf-select-trigger__main')?.focus(); }
  }
  function clear() { value = treeCheckable ? [] : ''; onValueChange?.(value, []); }
</script>

<div bind:this={root} class={`bf-select-root ${className}`}>
  <SelectTrigger display={labels.join(', ')} {placeholder} {label} {error} {helperText} {size} {disabled} {clearable} {open} {popupId} popupRole="tree" onToggle={toggle} onClear={clear} onkeydown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); open = true; } }} />
  {#if open && !disabled}
    <SelectOverlay anchor={root} id={popupId} role="dialog" ariaLabel="Choose a tree item" onClose={close} class="bf-treeselect-overlay">
      {#if searchable}<div class="bf-select-overlay__search"><Icon name="Search" size="sm" /><input bind:this={searchInput} bind:value={query} placeholder="Search nodes" aria-label="Search nodes" /></div>{/if}
      {#if treeData.length}<Tree data={treeData} selectable multiple={treeCheckable} showCheckboxes={treeCheckable} canSelect={(node) => !onlyLeafSelectable || !node.children?.length} bind:expandedKeys={expanded} selectedKeys={selected} onSelect={change} />{:else}<div class="bf-select-overlay__empty">No matching nodes</div>{/if}
    </SelectOverlay>
  {/if}
</div>
