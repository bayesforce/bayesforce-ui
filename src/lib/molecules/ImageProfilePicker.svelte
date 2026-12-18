<script lang="ts">
  import { tick } from 'svelte';
  import Avatar from '../atoms/Avatar.svelte';
  import Button from '../atoms/Button.svelte';
  import Slider from '../atoms/Slider.svelte';
  import { portal } from './floating.js';

  let { fullName, defaultValue = null, value = $bindable<string | File | null>(defaultValue), onValueChange, variant = 'default', disabled = false, readOnly = false, label, helperText, uploadButtonLabel = 'Upload photo', changeButtonLabel = 'Change photo', deleteButtonLabel = 'Remove photo', class: className = '' }: {
    fullName?: string; defaultValue?: string | File | null; value?: string | File | null; onValueChange?: (image: string | File | null) => void;
    variant?: 'default' | 'compact'; disabled?: boolean; readOnly?: boolean; label?: string; helperText?: string;
    uploadButtonLabel?: string; changeButtonLabel?: string; deleteButtonLabel?: string; class?: string;
  } = $props();
  let input = $state<HTMLInputElement>();
  let canvas = $state<HTMLCanvasElement>();
  let modal = $state<HTMLElement>();
  let fileUrl = $state<string | null>(null);
  let rawUrl = $state<string | null>(null);
  let cropOpen = $state(false);
  let cropReady = $state(false);
  let zoom = $state(1);
  let sourceImage = $state<HTMLImageElement | null>(null);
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
  $effect(() => {
    if (!cropOpen || !rawUrl) { sourceImage = null; return; }
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (!cancelled) sourceImage = image;
    };
    image.onerror = () => { if (!cancelled) localError = 'Could not preview this image.'; };
    image.src = rawUrl;
    return () => { cancelled = true; };
  });
  $effect(() => {
    const image = sourceImage;
    const target = canvas;
    const scaleFactor = zoom;
    if (!cropOpen || !image || !target) return;
    const context = target.getContext('2d');
    if (!context) return;
    const size = 320;
    if (target.width !== size || target.height !== size) { target.width = size; target.height = size; }
    const scale = Math.max(size / image.width, size / image.height) * scaleFactor;
    const width = image.width * scale, height = image.height * scale;
    context.clearRect(0, 0, size, size);
    context.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
    cropReady = true;
  });
  $effect(() => {
    if (!cropOpen) return;
    void tick().then(() => modal?.querySelector<HTMLElement>('button')?.focus());
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); cancel(); return; }
      if (event.key !== 'Tab' || !modal) return;
      const focusable = [...modal.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),[tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  });
  function change(next: string | File | null) { value = next; localError = ''; onValueChange?.(next); }
  function selected(event: Event) {
    const target = event.currentTarget as HTMLInputElement;
    const file = target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) localError = 'Choose an image file.';
      else { rawUrl = URL.createObjectURL(file); sourceImage = null; zoom = 1; cropReady = false; cropOpen = true; localError = ''; }
    }
    target.value = '';
  }
  function cancel() { cropOpen = false; cropReady = false; sourceImage = null; if (rawUrl) URL.revokeObjectURL(rawUrl); rawUrl = null; }
  function save() { if (!canvas || !cropReady) return; change(canvas.toDataURL('image/jpeg', .9)); cancel(); }
</script>

<div class={`bf-profilepicker bf-profilepicker--${variant} ${className}`}>
  {#if label}<label class="bf-select-field__label" for={id}>{label}</label>{/if}
  <input bind:this={input} id={id} type="file" accept="image/*" aria-label={label ?? uploadButtonLabel} disabled={disabled || readOnly} class="bf-visually-hidden" tabindex="-1" onchange={selected} />
  <div class="bf-profilepicker__body"><Avatar name={fullName} src={preview ?? undefined} size={variant === 'compact' ? 'lg' : 'xl'} />
    {#if !disabled && !readOnly}<div class="bf-profilepicker__actions">
      <Button variant={preview ? 'secondary' : 'outline'} size="sm" leftIcon="Upload" onclick={() => input?.click()}>{preview ? changeButtonLabel : uploadButtonLabel}</Button>
      {#if preview}<Button variant="text" size="sm" leftIcon="Close" onclick={() => change(null)}>{deleteButtonLabel}</Button>{/if}
    </div>{/if}
  </div>
  {#if localError}<p class="bf-select-field__error" role="alert">{localError}</p>{:else if helperText}<p class="bf-select-field__help">{helperText}</p>{/if}
</div>
{#if cropOpen && rawUrl}
  <div use:portal class="bf-profilepicker__backdrop">
    <div bind:this={modal} class="bf-profilepicker__modal" role="dialog" aria-modal="true" aria-label="Adjust profile image" tabindex="-1">
      <h2>Adjust profile image</h2><p>Zoom to frame the part of the photo you want to show.</p>
      <div class="bf-profilepicker__crop"><canvas bind:this={canvas} aria-label="Cropped profile image preview"></canvas></div>
      <label class="bf-profilepicker__zoom">Zoom <Slider min={1} max={3} step={0.05} value={zoom} onChange={(next) => { if (typeof next === 'number') zoom = next; }} showTooltip={false} /></label>
      <div class="bf-profilepicker__modal-actions"><Button variant="outline" size="sm" onclick={cancel}>Cancel</Button><Button size="sm" disabled={!cropReady} onclick={save}>Save photo</Button></div>
    </div>
  </div>
{/if}
