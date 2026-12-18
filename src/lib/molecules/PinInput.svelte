<script lang="ts">
  import { tick, onMount } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  let { value = $bindable(''), length = 4, type = 'number', mask = false, showMaskToggle = false, separator = false, groupSize = 3, placeholder = '', onValueChange, onChange, onComplete, size = 'md', error = false, success = false, disabled = false, autoFocus = false, class: className = '' }: { value?: string; length?: number; type?: 'number' | 'text' | 'alphanumeric'; mask?: boolean; showMaskToggle?: boolean; separator?: boolean | string; groupSize?: number; placeholder?: string; onValueChange?: (value: string) => void; onChange?: (value: string) => void; onComplete?: (value: string) => void; size?: 'sm' | 'md' | 'lg'; error?: boolean; success?: boolean; disabled?: boolean; autoFocus?: boolean; class?: string } = $props();
  let inputs: HTMLInputElement[] = [];
  let visible = $state(false);
  onMount(() => { if (autoFocus) focus(0); });
  const allowed = (text: string) => type === 'number' ? text.replace(/\D/g, '') : type === 'alphanumeric' ? text.replace(/[^a-z0-9]/gi, '') : text;
  function update(next: string) { value = next.slice(0, length); onValueChange?.(value); onChange?.(value); if (value.length === length) onComplete?.(value); }
  function focus(index: number) { inputs[Math.max(0, Math.min(length - 1, index))]?.focus(); }
  async function paste(event: ClipboardEvent, index: number) { event.preventDefault(); const text = allowed(event.clipboardData?.getData('text') ?? ''); const chars = value.padEnd(length, ' ').split(''); for (let i = 0; i < text.length && index + i < length; i++) chars[index + i] = text[i]; update(chars.join('').trimEnd()); await tick(); focus(Math.min(length - 1, index + text.length)); }
  function key(event: KeyboardEvent, index: number) { if (event.key === 'Backspace' && !value[index]) { event.preventDefault(); focus(index - 1); } else if (event.key === 'ArrowLeft') { event.preventDefault(); focus(index - 1); } else if (event.key === 'ArrowRight') { event.preventDefault(); focus(index + 1); } }
</script>
<div class={`bf-pin bf-pin--${size} ${className}`} data-error={error} data-success={success} role="group" aria-label="PIN code">
  {#each Array.from({ length }) as _, index}
    {#if separator && index > 0 && index % groupSize === 0}<span class="separator" aria-hidden="true">{typeof separator === 'string' ? separator : '–'}</span>{/if}
    <input bind:this={inputs[index]} type={mask && !visible ? 'password' : 'text'} inputmode={type === 'number' ? 'numeric' : 'text'} autocomplete={index === 0 ? 'one-time-code' : 'off'} aria-label={`Digit ${index + 1} of ${length}`} value={value[index] ?? ''} {placeholder} {disabled} maxlength="1" oninput={async (event) => { const text = allowed(event.currentTarget.value); const chars = value.padEnd(length, ' ').split(''); chars[index] = text.slice(-1) || ' '; update(chars.join('').trimEnd()); if (text) { await tick(); focus(index + 1); } }} onkeydown={(event) => key(event, index)} onpaste={(event) => paste(event, index)} />
  {/each}
  {#if showMaskToggle && mask}<button class="toggle" type="button" aria-label={visible ? 'Hide PIN' : 'Show PIN'} onclick={() => visible = !visible}><Icon name={visible ? 'EyeOff' : 'Eye'} size={16} /></button>{/if}
</div>
<style>.bf-pin { display: inline-flex; align-items: center; gap: .4rem; }.bf-pin input { box-sizing: border-box; width: 42px; height: 44px; border: 1px solid #d9ded9; border-radius: 8px; background: white; color: #303832; text-align: center; font: 650 1rem var(--bf-font-body,sans-serif); }.bf-pin input:focus { border-color: #69756d; outline: 3px solid #e9eeea; }.bf-pin--sm input { width: 34px; height: 36px; }.bf-pin--lg input { width: 50px; height: 52px; }.bf-pin[data-error='true'] input { border-color: #b7656a; }.bf-pin[data-success='true'] input { border-color: #4a9b72; }.separator { padding: 0 .25rem; color:#536158; }.toggle { display: inline-flex; padding: .35rem; border: 0; background: transparent; color: #5b665e; cursor: pointer; }</style>
