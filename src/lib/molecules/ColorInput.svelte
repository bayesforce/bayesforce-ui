<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  export type ColorFormat = 'hex' | 'rgb' | 'hsl';
  let { value = $bindable('#303438'), format = 'hex', showFormatToggle = false, size = 'md', disabled = false, onChange, class: className = '' }: { value?: string; format?: ColorFormat; showFormatToggle?: boolean; size?: 'sm' | 'md' | 'lg'; disabled?: boolean; onChange?: (color: string) => void; class?: string } = $props();
  let activeFormat = $state<ColorFormat>();
  let copied = $state(false);
  let currentFormat = $derived(activeFormat ?? format);
  function rgb(hex: string) { const normalized = hex.replace('#', ''); const full = normalized.length === 3 ? normalized.split('').map((part) => part + part).join('') : normalized; const number = parseInt(full, 16); return Number.isFinite(number) ? [(number >> 16) & 255, (number >> 8) & 255, number & 255] : [48, 52, 56]; }
  function display(hex: string) { if (currentFormat === 'hex') return hex.toUpperCase(); const [r, g, b] = rgb(hex); if (currentFormat === 'rgb') return `rgb(${r}, ${g}, ${b})`; const red = r / 255, green = g / 255, blue = b / 255; const max = Math.max(red, green, blue), min = Math.min(red, green, blue), delta = max - min; let hue = 0; const light = (max + min) / 2; const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * light - 1)); if (delta) { if (max === red) hue = ((green - blue) / delta) % 6; else if (max === green) hue = (blue - red) / delta + 2; else hue = (red - green) / delta + 4; hue *= 60; } return `hsl(${Math.round((hue + 360) % 360)}, ${Math.round(saturation * 100)}%, ${Math.round(light * 100)}%)`; }
  function set(next: string) { if (!/^#[\da-f]{6}$/i.test(next) && !/^#[\da-f]{3}$/i.test(next)) return; value = next.toUpperCase(); onChange?.(value); }
  function toggleFormat() { const formats: ColorFormat[] = ['hex', 'rgb', 'hsl']; activeFormat = formats[(formats.indexOf(currentFormat) + 1) % formats.length]; }
  async function copy() { try { await navigator.clipboard.writeText(display(value)); copied = true; setTimeout(() => copied = false, 1800); } catch { copied = false; } }
</script>
<div class={`bf-color-input bf-input-shell bf-input-shell--${size} ${className}`} data-disabled={disabled}>
  <label class="swatch" title="Choose color"><input type="color" value={/^#[\da-f]{6}$/i.test(value) ? value : '#303438'} {disabled} oninput={(event) => set(event.currentTarget.value)} aria-label="Choose color" /></label>
  {#if currentFormat === 'hex'}<input class="bf-input" type="text" value={display(value)} {disabled} aria-label="Color value" onchange={(event) => set(event.currentTarget.value)} />{:else}<input class="bf-input" type="text" value={display(value)} readonly aria-label="Color value" title="Use the swatch to change this color" />{/if}
  {#if showFormatToggle}<button class="format" type="button" {disabled} aria-label="Change color format" onclick={toggleFormat}>{currentFormat}</button>{/if}
  <button class="bf-input-action" type="button" {disabled} aria-label={copied ? 'Copied color' : 'Copy color'} onclick={copy}><Icon name={copied ? 'Check' : 'Copy'} size={15} /></button>
</div>
<style>.bf-color-input { width: min(100%, 360px); }.swatch { position: relative; display: inline-flex; flex: none; width: 24px; height: 24px; overflow: hidden; border: 1px solid #d9ded9; border-radius: 6px; cursor: pointer; }.swatch input { position: absolute; inset: -5px; width: 34px; height: 34px; padding: 0; border: 0; cursor: pointer; }.format { padding: .2rem .35rem; border: 1px solid #d9ded9; border-radius: 4px; background: #f5f6f5; color: #5b665e; font: 700 .65rem var(--bf-font-body,sans-serif); text-transform: uppercase; cursor: pointer; }</style>
