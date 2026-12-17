<script lang="ts">
  import FileItem from '../atoms/FileItem.svelte';
  import Icon from '../atoms/Icon.svelte';

  export type FileItemData = { name: string; size?: number | string; url?: string; status?: 'loading' | 'success' | 'error'; file?: File };
  let { defaultValue = [], value = $bindable<(File | FileItemData)[]>(defaultValue), onValueChange, accept, multiple = true, maxSize, title = 'Choose files or drop them here', subtitle, disabled = false, loading = false, label, helperText, error, class: className = '' }: {
    defaultValue?: (File | FileItemData)[]; value?: (File | FileItemData)[]; onValueChange?: (files: FileItemData[]) => void;
    accept?: string; multiple?: boolean; maxSize?: number; title?: string; subtitle?: string; disabled?: boolean; loading?: boolean;
    label?: string; helperText?: string; error?: string | boolean; class?: string;
  } = $props();
  let input = $state<HTMLInputElement>();
  let dropzone = $state<HTMLButtonElement>();
  let dragging = $state(false);
  let localError = $state('');
  let id = $props.id();
  let files = $derived(value.map((entry) => typeof File !== 'undefined' && entry instanceof File ? { name: entry.name, size: entry.size, file: entry, status: 'success' as const } : entry as FileItemData));
  function matches(file: File) {
    if (!accept) return true;
    return accept.split(',').map((part) => part.trim().toLowerCase()).some((part) => {
      if (!part) return false;
      if (part.startsWith('.')) return file.name.toLowerCase().endsWith(part);
      if (part.endsWith('/*')) return file.type.toLowerCase().startsWith(part.slice(0, -1));
      return file.type.toLowerCase() === part;
    });
  }
  function process(incoming: File[]) {
    if (disabled || loading) return;
    const accepted = incoming.filter((file) => matches(file) && (maxSize === undefined || file.size <= maxSize));
    localError = accepted.length === incoming.length ? '' : `${incoming.length - accepted.length} file${incoming.length - accepted.length === 1 ? '' : 's'} rejected. Check type and size.`;
    if (!accepted.length) return;
    const next = accepted.map((file) => ({ name: file.name, size: file.size, file, status: 'success' as const }));
    value = multiple ? [...files, ...next] : [next[0]];
    onValueChange?.(value as FileItemData[]);
  }
  function changed(event: Event) { const target = event.currentTarget as HTMLInputElement; process([...target.files ?? []]); target.value = ''; }
  function remove(index: number) { if (disabled || loading) return; value = files.filter((_, current) => current !== index); onValueChange?.(value as FileItemData[]); }
  function drop(event: DragEvent) { event.preventDefault(); dragging = false; process([...event.dataTransfer?.files ?? []]); }
  function bytes(size: number | string | undefined) { if (typeof size !== 'number') return size; return size >= 1048576 ? `${(size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(size / 1024))} KB`; }
</script>

<div class={`bf-fileupload ${className}`}>
  {#if label}<label class="bf-select-field__label" for={id}>{label}</label>{/if}
  <input bind:this={input} id={id} type="file" {accept} {multiple} disabled={disabled || loading} class="bf-visually-hidden" onchange={changed} tabindex="-1" />
  <button bind:this={dropzone} type="button" class="bf-fileupload__dropzone" class:bf-fileupload__dropzone--dragging={dragging} class:bf-fileupload__dropzone--error={!!error || !!localError} disabled={disabled || loading} aria-busy={loading || undefined} onclick={() => input?.click()} ondragenter={(event) => { event.preventDefault(); dragging = true; }} ondragover={(event) => event.preventDefault()} ondragleave={(event) => { if (!dropzone?.contains(event.relatedTarget as Node)) dragging = false; }} ondrop={drop}>
    <span class="bf-fileupload__icon"><Icon name={loading ? 'Loading' : 'Upload'} size="lg" /></span><strong>{title}</strong>{#if subtitle}<small>{subtitle}</small>{/if}
  </button>
  {#if files.length}<ul class="bf-fileupload__files">{#each files as file, index (index)}<li><FileItem filename={file.name} fileSize={bytes(file.size)} thumbnailUrl={file.url} /><button type="button" aria-label={`Remove ${file.name}`} disabled={disabled || loading} onclick={() => remove(index)}><Icon name="Close" size="sm" /></button></li>{/each}</ul>{/if}
  {#if localError}<p class="bf-select-field__error" role="alert">{localError}</p>{:else if error && typeof error === 'string'}<p class="bf-select-field__error">{error}</p>{:else if helperText}<p class="bf-select-field__help">{helperText}</p>{/if}
</div>
