<script lang="ts">
  import Dropdown from '../../src/lib/molecules/Dropdown.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  import type { DropdownMenuItem, DropdownPlacement, DropdownTrigger } from '../../src/lib/molecules/dropdown.js';

  let { items, trigger = 'click', placement = 'bottomLeft', arrow = true, selectable = false, selectedKeys = [], truncate = true, closeOnSelect = true, disabled = false }: {
    items: DropdownMenuItem[];
    trigger?: DropdownTrigger;
    placement?: DropdownPlacement;
    arrow?: boolean;
    selectable?: boolean;
    selectedKeys?: (string | number)[];
    truncate?: boolean;
    closeOnSelect?: boolean;
    disabled?: boolean;
  } = $props();
  let lastAction = $state('Choose an action');
</script>

<div class="playground">
  <Dropdown {items} {trigger} {placement} {arrow} {selectable} {selectedKeys} {truncate} {closeOnSelect} {disabled} onSelect={(item) => lastAction = typeof item.label === 'string' ? item.label : String(item.key)}>
    <Button variant="primary" rightIcon="ArrowDown" {disabled}>Actions</Button>
  </Dropdown>
  <p aria-live="polite">{lastAction}</p>
</div>

<style>
  .playground { display: grid; justify-items: start; align-content: start; gap: 16px; min-height: 360px; padding: 70px; font-family: var(--bf-font-body); }
  p { color: var(--bf-slate-gray); font-size: 13px; }
</style>
