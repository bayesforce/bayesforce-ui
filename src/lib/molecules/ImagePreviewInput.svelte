<script lang="ts">
  import Button from '../atoms/Button.svelte';
  import Icon from '../atoms/Icon.svelte';

  let { defaultValue = null, value = $bindable<File | string | null>(defaultValue), onValueChange, label, helperText, error, width = 220, height = 130, objectFit = 'cover', uploadButtonLabel = 'Upload image', removeButtonLabel = 'Remove', changeButtonLabel = 'Change', disabled = false, readOnly = false, accept = 'image/*', class: className = '' }: {
    defaultValue?: File | string | null; value?: File | string | null; onValueChange?: (image: File | string | null) => void;
    label?: string; helperText?: string; error?: string | boolean; width?: number | string; height?: number | string; objectFit?: 'cover' | 'contain' | 'fill';
    uploadButtonLabel?: string; removeButtonLabel?: string; changeButtonLabel?: string; disabled?: boolean; readOnly?: boolean; accept?: string; class?: string;
  } = $props();
  let input = $state<HTMLInputElement>();
  let fileUrl = $state<string | null>(null);
  let localError = $state('');
  let id = $props.id();
  let preview = $derived(typeof value === 'string' ? value : fileUrl);
  $effect(() => {
    const current = value;
    if (typeof File === 'undefined' || !(current instanceof File)) { fileUrl = null; return; }
    const url = URL.createObjectURL(current);
    fileUrl = url;
    return () => URL.revokeObjectURL(url);
  });
  function change(next: File | string | null) { value = next; localError = ''; onValueChange?.(next); }
  function selected(event: Event) {
    const target = event.currentTarget as HTMLInputElement;
    const file = target.files?.[0];
    if (file) { if (file.type.startsWith('image/')) change(file); else localError = 'Choose an image file.'; }
    target.value = '';
  }
  function dimension(value: number | string) { return typeof value === 'number' ? `${value}px` : value; }
</script>

<div class={`bf-imagepreview ${className}`}>
  {#if label}<label class="bf-select-field__label" for={id}>{label}</label>{/if}
  <input bind:this={input} id={id} type="file" {accept} disabled={disabled || readOnly} class="bf-visually-hidden" tabindex="-1" onchange={selected} />
  {#if preview}
    <div class="bf-imagepreview__frame" class:bf-imagepreview__frame--error={!!error} style:width={dimension(width)} style:height={dimension(height)}><img src={preview} alt={label ?? 'Selected image'} style:object-fit={objectFit} /></div>
    {#if !disabled && !readOnly}<div class="bf-imagepreview__actions"><Button variant="outline" size="sm" leftIcon="Close" onclick={() => change(null)}>{removeButtonLabel}</Button><Button variant="secondary" size="sm" leftIcon="Upload" onclick={() => input?.click()}>{changeButtonLabel}</Button></div>{/if}
  {:else}
    <button type="button" class="bf-imagepreview__empty" class:bf-imagepreview__frame--error={!!error} style:width={dimension(width)} style:height={dimension(height)} disabled={disabled || readOnly} onclick={() => input?.click()}><Icon name="Image" size="lg" /><span>{uploadButtonLabel}</span></button>
  {/if}
  {#if localError}<p class="bf-select-field__error" role="alert">{localError}</p>{:else if error && typeof error === 'string'}<p class="bf-select-field__error">{error}</p>{:else if helperText}<p class="bf-select-field__help">{helperText}</p>{/if}
</div>
