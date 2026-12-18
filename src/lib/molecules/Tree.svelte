<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  export type TreeKey = string | number;
  export type TreeNode = { id: TreeKey; label: string | Snippet; icon?: IconName; children?: TreeNode[]; disabled?: boolean; data?: unknown };
  type VisibleNode = { node: TreeNode; depth: number; parent?: TreeKey; position: number; setSize: number };
  let { data, defaultExpandedKeys = [], expandedKeys = $bindable(defaultExpandedKeys), defaultSelectedKeys = [], selectedKeys = $bindable(defaultSelectedKeys), selectable = true, multiple = false, showCheckboxes = false, canSelect, onExpand, onSelect, renderNode, showLines = true, class: className = '' }: {
    data: TreeNode[]; defaultExpandedKeys?: TreeKey[]; expandedKeys?: TreeKey[]; defaultSelectedKeys?: TreeKey[]; selectedKeys?: TreeKey[];
    selectable?: boolean; multiple?: boolean; showCheckboxes?: boolean; canSelect?: (node: TreeNode) => boolean; onExpand?: (keys: TreeKey[], node: TreeNode) => void; onSelect?: (keys: TreeKey[], node: TreeNode) => void;
    renderNode?: Snippet<[TreeNode]>; showLines?: boolean; class?: string;
  } = $props();
  let root: HTMLElement;
  let focusedId = $state<TreeKey>();
  let typeBuffer = '';
  let typeTimer: ReturnType<typeof setTimeout> | undefined;

  function flatten(nodes: TreeNode[], depth = 1, parent?: TreeKey): VisibleNode[] {
    const result: VisibleNode[] = [];
    nodes.forEach((node, index) => {
      result.push({ node, depth, parent, position: index + 1, setSize: nodes.length });
      if (node.children?.length && expandedKeys.includes(node.id)) result.push(...flatten(node.children, depth + 1, node.id));
    });
    return result;
  }
  let visible = $derived(flatten(data));

  function expand(node: TreeNode) {
    if (node.disabled || !node.children?.length) return;
    expandedKeys = expandedKeys.includes(node.id) ? expandedKeys.filter((key) => key !== node.id) : [...expandedKeys, node.id];
    onExpand?.(expandedKeys, node);
  }
  function select(node: TreeNode) {
    if (node.disabled || !selectable || (canSelect && !canSelect(node))) return;
    selectedKeys = multiple
      ? selectedKeys.includes(node.id) ? selectedKeys.filter((key) => key !== node.id) : [...selectedKeys, node.id]
      : [node.id];
    onSelect?.(selectedKeys, node);
  }
  async function focus(id: TreeKey) {
    focusedId = id;
    await tick();
    root.querySelector<HTMLElement>(`[data-tree-key="${CSS.escape(String(id))}"]`)?.focus();
  }
  function keydown(event: KeyboardEvent) {
    const row = (event.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]');
    if (!row || !root.contains(row)) return;
    const index = visible.findIndex(({ node }) => String(node.id) === row.dataset.treeKey);
    if (index < 0) return;
    const { node, parent } = visible[index];
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      let next = index + step;
      while (next >= 0 && next < visible.length && visible[next].node.disabled) next += step;
      if (visible[next]) void focus(visible[next].node.id);
    } else if (event.key === 'ArrowRight') {
      if (node.children?.length) {
        event.preventDefault();
        if (!expandedKeys.includes(node.id)) expand(node);
        else if (visible[index + 1]) void focus(visible[index + 1].node.id);
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (node.children?.length && expandedKeys.includes(node.id)) expand(node);
      else if (parent !== undefined) void focus(parent);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const target = event.key === 'Home' ? visible.find(({ node }) => !node.disabled) : [...visible].reverse().find(({ node }) => !node.disabled);
      if (target) void focus(target.node.id);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select(node);
      if (node.children?.length) expand(node);
    } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      clearTimeout(typeTimer);
      typeBuffer += event.key.toLocaleLowerCase();
      typeTimer = setTimeout(() => typeBuffer = '', 550);
      const match = visible.find(({ node }) => !node.disabled && typeof node.label === 'string' && node.label.toLocaleLowerCase().startsWith(typeBuffer));
      if (match) void focus(match.node.id);
    }
  }
</script>

<div bind:this={root} class={`bf-tree ${showLines ? 'bf-tree--lines' : ''} ${className}`} role="tree" aria-multiselectable={multiple || undefined} tabindex="-1">
  {#each visible as { node, depth, parent, position, setSize } (node.id)}
    <div class="bf-tree__row" role="presentation" style:--bf-tree-depth={depth - 1}>
      <div class="bf-tree__item" class:bf-tree__item--selected={selectedKeys.includes(node.id)} class:bf-tree__item--disabled={node.disabled} role="treeitem" data-tree-key={String(node.id)} aria-level={depth} aria-posinset={position} aria-setsize={setSize} aria-expanded={node.children?.length ? expandedKeys.includes(node.id) : undefined} aria-selected={selectable ? selectedKeys.includes(node.id) : undefined} aria-disabled={node.disabled || undefined} tabindex={node.disabled ? -1 : (focusedId ?? visible.find(({ node }) => !node.disabled)?.node.id) === node.id ? 0 : -1} onkeydown={keydown} onclick={() => { if (node.disabled) return; focusedId = node.id; select(node); if (node.children?.length) expand(node); }}>
        {#if node.children?.length}
          <button type="button" class="bf-tree__toggle" aria-label={`${expandedKeys.includes(node.id) ? 'Collapse' : 'Expand'} ${typeof node.label === 'string' ? node.label : 'node'}`} aria-expanded={expandedKeys.includes(node.id)} disabled={node.disabled} tabindex="-1" onclick={(event) => { event.stopPropagation(); expand(node); }}><span class:bf-tree__chevron--open={expandedKeys.includes(node.id)}><Icon name="ChevronRight" size="xs" /></span></button>
        {:else}<span class="bf-tree__toggle bf-tree__toggle--empty" aria-hidden="true"></span>{/if}
        {#if showCheckboxes}
          {#if !canSelect || canSelect(node)}<span class="bf-tree__checkbox" class:bf-tree__checkbox--checked={selectedKeys.includes(node.id)} aria-hidden="true">{#if selectedKeys.includes(node.id)}<Icon name="Check" size="xs" />{/if}</span>{:else}<span class="bf-tree__checkbox bf-tree__checkbox--placeholder" aria-hidden="true"></span>{/if}
        {/if}
        {#if node.icon}<Icon name={node.icon} size="sm" />{/if}
        <span class="bf-tree__label">{#if renderNode}{@render renderNode(node)}{:else if typeof node.label === 'string'}{node.label}{:else}{@render node.label()}{/if}</span>
      </div>
    </div>
  {/each}
</div>
