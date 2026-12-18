<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import type { SelectSize } from '../molecules/selectTypes.js';

  export type TableColumn = { header: string; accessor: string; type?: 'text' | 'number' | 'select'; options?: { label: string; value: string }[]; placeholder?: string; width?: string };
  export type TableRow = Record<string, string | number | null | undefined>;
  let { columns, defaultValue = [], value = $bindable<TableRow[]>(defaultValue), onValueChange, addButtonLabel = 'Add row', disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    columns: TableColumn[]; defaultValue?: TableRow[]; value?: TableRow[]; onValueChange?: (rows: TableRow[]) => void;
    addButtonLabel?: string; disabled?: boolean; error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let id = $props.id();
  function update(next: TableRow[]) { value = next; onValueChange?.(next); }
  function add() { if (disabled) return; update([...value, Object.fromEntries(columns.map((column) => [column.accessor, '']))]); }
  function remove(index: number) { if (disabled) return; update(value.filter((_, row) => row !== index)); }
  function change(index: number, accessor: string, text: string, type: TableColumn['type']) {
    if (disabled) return;
    const next = value.map((row, rowIndex) => rowIndex === index ? { ...row, [accessor]: type === 'number' ? text === '' ? null : Number(text) : text } : row);
    update(next);
  }
</script>

<div class={`bf-tableinput bf-tableinput--${size} ${className}`}>
  {#if label}<div id={id} class="bf-select-field__label">{label}</div>{/if}
  <div class="bf-tableinput__scroll"><table aria-labelledby={label ? id : undefined}>
    <thead><tr>{#each columns as column (column.accessor)}<th scope="col" style:width={column.width}>{column.header}</th>{/each}{#if !disabled}<th scope="col" class="bf-tableinput__actions-heading"><span class="sr-only">Actions</span></th>{/if}</tr></thead>
    <tbody>
      {#each value as row, index}
        <tr>{#each columns as column (column.accessor)}<td>
          {#if column.type === 'select'}<select value={String(row[column.accessor] ?? '')} {disabled} aria-label={`${column.header} row ${index + 1}`} onchange={(event) => change(index, column.accessor, event.currentTarget.value, column.type)}><option value="">Select</option>{#each column.options ?? [] as option (option.value)}<option value={option.value}>{option.label}</option>{/each}</select>
          {:else}<input type={column.type === 'number' ? 'number' : 'text'} value={row[column.accessor] ?? ''} placeholder={column.placeholder} {disabled} aria-label={`${column.header} row ${index + 1}`} oninput={(event) => change(index, column.accessor, event.currentTarget.value, column.type)} />{/if}
        </td>{/each}{#if !disabled}<td class="bf-tableinput__actions"><button type="button" aria-label={`Remove row ${index + 1}`} onclick={() => remove(index)}><Icon name="Close" size="sm" /></button></td>{/if}</tr>
      {:else}<tr><td class="bf-tableinput__empty" colspan={columns.length + (disabled ? 0 : 1)}>No rows yet</td></tr>{/each}
    </tbody>
  </table></div>
  {#if !disabled}<button type="button" class="bf-tableinput__add" onclick={add}><Icon name="Add" size="sm" />{addButtonLabel}</button>{/if}
  {#if error && typeof error === 'string'}<p class="bf-select-field__error">{error}</p>{:else if helperText}<p class="bf-select-field__help">{helperText}</p>{/if}
</div>
