<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import { formatColor, hexToRgb, hslToHex, hsvToHex, normalizeHex, parseColor, rgbToHex, rgbToHsl, rgbToHsv } from './colorMath.js';
  import type { HSL, HSV, RGB } from './colorMath.js';

  export type ColorFormat = 'hex' | 'rgb' | 'hsl';
  const DEFAULT_SWATCHES = ['#303438', '#FFFFFF', '#AAB5AF', '#52685B', '#8A9DB3', '#C2A371', '#776B8C', '#AD6C63'];
  const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

  let {
    value = $bindable(''),
    format = 'hex',
    showFormatToggle = false,
    size = 'md',
    disabled = false,
    name,
    swatches = DEFAULT_SWATCHES,
    onChange,
    onValueChange,
    class: className = '',
    classNames = {}
  }: {
    value?: string;
    format?: ColorFormat;
    showFormatToggle?: boolean;
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    name?: string;
    swatches?: string[];
    onChange?: (color: string) => void;
    onValueChange?: (color: string) => void;
    class?: string;
    classNames?: { root?: string; shell?: string; popover?: string; swatch?: string };
  } = $props();

  let root: HTMLDivElement;
  let saturationArea = $state<HTMLButtonElement>();
  let open = $state(false);
  let activeFormat = $state<ColorFormat>();
  let currentFormat = $derived(activeFormat ?? format);
  // The picker needs a canvas color, but an omitted value remains empty for consumers.
  let color = $derived(normalizeHex(value) ?? '#FFFFFF');
  let rgb = $derived(hexToRgb(color));
  let hsl = $derived(rgbToHsl(rgb));
  let hsv = $derived(rgbToHsv(rgb));
  let lastHue = $state<number>();
  let hue = $derived(hsv.s === 0 || hsv.v === 0 ? (lastHue ?? hsv.h) : hsv.h);
  let typedText = $state('');
  let copied = $state(false);
  let hasEyedropper = $state(false);
  let invalidText = $state(false);

  // Keep the text field in sync with external value changes and format changes.
  $effect(() => { typedText = value ? formatColor(color, currentFormat) : ''; invalidText = false; });
  onMount(() => {
    hasEyedropper = 'EyeDropper' in window;
    const closeOnOutside = (event: PointerEvent) => { if (!root?.contains(event.target as Node)) open = false; };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') open = false; };
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('pointerdown', closeOnOutside); document.removeEventListener('keydown', closeOnEscape); };
  });

  function setColor(next: string) {
    const normalized = normalizeHex(next);
    if (!normalized || disabled) return;
    value = normalized;
    invalidText = false;
    onChange?.(normalized);
    onValueChange?.(normalized);
  }
  function cycleFormat() {
    const formats: ColorFormat[] = ['hex', 'rgb', 'hsl'];
    activeFormat = formats[(formats.indexOf(currentFormat) + 1) % formats.length];
  }
  function textChange(text: string) {
    typedText = text;
    const parsed = parseColor(text);
    invalidText = !parsed;
    if (parsed) setColor(parsed);
  }
  function updateRgb(channel: keyof RGB, number: number) {
    if (!Number.isFinite(number)) return;
    setColor(rgbToHex({ ...rgb, [channel]: clamp(number, 255) }));
  }
  function updateHsl(channel: keyof HSL, number: number) {
    if (!Number.isFinite(number)) return;
    setColor(hslToHex({ ...hsl, [channel]: clamp(number, channel === 'h' ? 360 : 100) }));
  }
  function channelGradient(channel: string) {
    if (currentFormat === 'rgb') {
      if (channel === 'r') return `linear-gradient(to right, rgb(0, ${rgb.g}, ${rgb.b}), rgb(255, ${rgb.g}, ${rgb.b}))`;
      if (channel === 'g') return `linear-gradient(to right, rgb(${rgb.r}, 0, ${rgb.b}), rgb(${rgb.r}, 255, ${rgb.b}))`;
      return `linear-gradient(to right, rgb(${rgb.r}, ${rgb.g}, 0), rgb(${rgb.r}, ${rgb.g}, 255))`;
    }
    if (channel === 'h') return 'linear-gradient(to right,#f44,#ffed66,#58b968,#59c5c7,#5b74dc,#bb6ac2,#f44)';
    if (channel === 's') return `linear-gradient(to right, hsl(${hsl.h}, 0%, ${hsl.l}%), hsl(${hsl.h}, 100%, ${hsl.l}%))`;
    return `linear-gradient(to right, #000, hsl(${hsl.h}, ${hsl.s}%, 50%), #fff)`;
  }
  function updateSaturation(clientX: number, clientY: number) {
    const bounds = saturationArea?.getBoundingClientRect();
    if (!bounds) return;
    if (!bounds.width || !bounds.height) return;
    const next: HSV = {
      h: hue,
      s: clamp((clientX - bounds.left) / bounds.width, 1),
      v: 1 - clamp((clientY - bounds.top) / bounds.height, 1)
    };
    setColor(hsvToHex(next));
  }
  function startSaturation(event: PointerEvent) {
    if (disabled) return;
    saturationArea?.setPointerCapture(event.pointerId);
    updateSaturation(event.clientX, event.clientY);
  }
  function moveSaturation(event: PointerEvent) {
    if (saturationArea?.hasPointerCapture(event.pointerId)) updateSaturation(event.clientX, event.clientY);
  }
  function saturationKey(event: KeyboardEvent) {
    const step = event.shiftKey ? 0.1 : 0.02;
    const next: HSV = { h: hue, s: hsv.s, v: hsv.v };
    if (event.key === 'ArrowLeft') next.s = clamp(next.s - step, 1);
    else if (event.key === 'ArrowRight') next.s = clamp(next.s + step, 1);
    else if (event.key === 'ArrowUp') next.v = clamp(next.v + step, 1);
    else if (event.key === 'ArrowDown') next.v = clamp(next.v - step, 1);
    else return;
    event.preventDefault();
    setColor(hsvToHex(next));
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(formatColor(color, currentFormat));
      copied = true;
      setTimeout(() => copied = false, 1600);
    } catch { copied = false; }
  }
  async function sample() {
    const Constructor = (window as Window & { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
    if (!Constructor) return;
    try { setColor((await new Constructor().open()).sRGBHex); } catch { /* Cancelled by the user. */ }
  }
</script>

<div bind:this={root} class={`bf-color-picker ${className} ${classNames.root ?? ''}`}>
  {#if name}<input type="hidden" {name} value={normalizeHex(value) ?? ''} {disabled} />{/if}
  <div class={`bf-color-input bf-input-shell bf-input-shell--${size} ${classNames.shell ?? ''}`} data-disabled={disabled} data-error={invalidText}>
    <button type="button" class={`swatch-trigger ${classNames.swatch ?? ''}`} style:background-color={value ? color : 'transparent'} aria-label="Open color picker" aria-expanded={open} {disabled} onclick={() => open = !open}></button>
    <input class="bf-input color-text" type="text" aria-label="Color value" placeholder="Choose a color" spellcheck="false" value={typedText} {disabled} oninput={(event) => textChange(event.currentTarget.value)} onblur={() => { if (invalidText) { typedText = value ? formatColor(color, currentFormat) : ''; invalidText = false; } }} />
    {#if showFormatToggle}<button class="format-toggle" type="button" {disabled} aria-label={`${currentFormat.toUpperCase()} format, change color format`} onclick={cycleFormat}>{currentFormat}</button>{/if}
    <button class="bf-input-action" type="button" {disabled} aria-label={copied ? 'Copied color' : 'Copy color'} onclick={copy}><Icon name={copied ? 'Check' : 'Copy'} size={15} /></button>
  </div>

  {#if open && !disabled}
    <div class={`popover ${classNames.popover ?? ''}`} role="dialog" aria-label="Color picker">
      <div class="tabs" aria-label="Color format">
        {#each ['hex', 'rgb', 'hsl'] as tab}<button type="button" class:active={currentFormat === tab} aria-pressed={currentFormat === tab} onclick={() => activeFormat = tab as ColorFormat}>{tab.toUpperCase()}</button>{/each}
      </div>

      {#if currentFormat === 'hex'}
        <div class="visual">
          <button bind:this={saturationArea} type="button" class="saturation" aria-label="Saturation and brightness; use arrow keys to adjust" style:background-color={`hsl(${hue}, 100%, 50%)`} onpointerdown={startSaturation} onpointermove={moveSaturation} onkeydown={saturationKey}>
            <span class="white-layer"></span><span class="black-layer"></span>
            <span class="sat-handle" style:left={`${hsv.s * 100}%`} style:top={`${(1 - hsv.v) * 100}%`} style:background-color={color}></span>
          </button>
          <input class="hue-range" type="range" aria-label="Hue" min="0" max="360" step="1" value={hue} oninput={(event) => { lastHue = Number(event.currentTarget.value); setColor(hsvToHex({ h: lastHue, s: hsv.s, v: hsv.v })); }} />
          <div class="contrast" style:background-color={color}><span>Preview</span><span style:color="#101413">Aa</span><span style:color="#FFFFFF">Aa</span></div>
        </div>
      {:else}
        <div class="channels">
          {#if currentFormat === 'rgb'}
            {#each ['r', 'g', 'b'] as channel}
              <label class="channel"><span>{channel.toUpperCase()}</span><input type="range" min="0" max="255" value={rgb[channel as keyof RGB]} style:background={channelGradient(channel)} aria-label={`${channel.toUpperCase()} channel`} oninput={(event) => updateRgb(channel as keyof RGB, Number(event.currentTarget.value))} /><input type="number" min="0" max="255" value={rgb[channel as keyof RGB]} aria-label={`${channel.toUpperCase()} value`} oninput={(event) => updateRgb(channel as keyof RGB, Number(event.currentTarget.value))} /></label>
            {/each}
          {:else}
            {#each ['h', 's', 'l'] as channel}
              <label class="channel"><span>{channel.toUpperCase()}</span><input type="range" min="0" max={channel === 'h' ? 360 : 100} value={hsl[channel as keyof HSL]} style:background={channelGradient(channel)} aria-label={`${channel.toUpperCase()} channel`} oninput={(event) => updateHsl(channel as keyof HSL, Number(event.currentTarget.value))} /><input type="number" min="0" max={channel === 'h' ? 360 : 100} value={hsl[channel as keyof HSL]} aria-label={`${channel.toUpperCase()} value`} oninput={(event) => updateHsl(channel as keyof HSL, Number(event.currentTarget.value))} /></label>
            {/each}
          {/if}
          <div class="contrast" style:background-color={color}><span>Preview</span><span style:color="#101413">Aa</span><span style:color="#FFFFFF">Aa</span></div>
        </div>
      {/if}

      <div class="palette" aria-label="Preset colors">
        {#each swatches as swatch}
          {#if normalizeHex(swatch)}<button type="button" class:chosen={color === normalizeHex(swatch)} style:background-color={swatch} aria-label={`Select ${swatch}`} aria-pressed={color === normalizeHex(swatch)} onclick={() => setColor(swatch)}></button>{/if}
        {/each}
        {#if hasEyedropper}<button type="button" class="sample" onclick={sample} aria-label="Sample color from screen">Pick</button>{/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .bf-color-picker { position: relative; width: min(100%, 360px); font-family: var(--bf-font-body, sans-serif); }
  .bf-color-input { width: 100%; box-sizing: border-box; }
  .swatch-trigger { flex: none; width: 25px; height: 25px; border: 1px solid #cbd2cd; border-radius: 6px; box-shadow: inset 0 0 0 2px #ffffff70; cursor: pointer; }
  .swatch-trigger:focus-visible,.format-toggle:focus-visible,.popover button:focus-visible,.saturation:focus-visible { outline: 2px solid #69756d; outline-offset: 2px; }
  .color-text { font-family: ui-monospace, SFMono-Regular, Consolas, monospace !important; font-size: .8rem !important; }
  .format-toggle { padding: .25rem .4rem; border: 1px solid #e1e6e1; border-radius: 5px; background: #f6f7f6; color: #46534a; font: 700 .65rem var(--bf-font-body,sans-serif); text-transform: uppercase; cursor: pointer; }
  .popover { position: absolute; top: calc(100% + 8px); left: 0; z-index: 30; width: min(308px, 90vw); box-sizing: border-box; display: grid; gap: 14px; padding: 14px; border: 1px solid #dfe5df; border-radius: 12px; background: #fff; box-shadow: 0 16px 38px #2021241c, 0 3px 8px #2021240b; }
  .tabs { display: flex; gap: 3px; padding: 3px; border-radius: 8px; background: #f0f2f0; }
  .tabs button { flex: 1; padding: 6px 0; border: 0; border-radius: 6px; background: transparent; color: #68746b; font: 700 .7rem var(--bf-font-body,sans-serif); cursor: pointer; }
  .tabs button.active { background: white; color: #263e2d; box-shadow: 0 1px 4px #20212416; }
  .visual,.channels { display: grid; gap: 13px; }
  .saturation { position: relative; display: block; width: 100%; height: 145px; padding: 0; border: 0; overflow: hidden; border-radius: 8px; cursor: crosshair; touch-action: none; }
  .white-layer,.black-layer { position: absolute; inset: 0; pointer-events: none; }
  .white-layer { background: linear-gradient(to right,#fff,transparent); }
  .black-layer { background: linear-gradient(to top,#000,transparent); }
  .sat-handle { position: absolute; width: 16px; height: 16px; box-sizing: border-box; border: 2px solid white; border-radius: 50%; box-shadow: 0 1px 5px #0008; transform: translate(-50%,-50%); pointer-events: none; }
  .hue-range { width: 100%; height: 12px; margin: 0; appearance: none; border-radius: 999px; background: linear-gradient(to right,#f44,#ffed66,#58b968,#59c5c7,#5b74dc,#bb6ac2,#f44); cursor: pointer; }
  .hue-range::-webkit-slider-thumb,.channel input[type='range']::-webkit-slider-thumb { width: 16px; height: 16px; appearance: none; border: 2px solid #46534a; border-radius: 50%; background: white; box-shadow: 0 1px 3px #0003; }
  .hue-range::-moz-range-thumb,.channel input[type='range']::-moz-range-thumb { width: 12px; height: 12px; border: 2px solid #46534a; border-radius: 50%; background: white; }
  .contrast { display: flex; align-items: center; justify-content: end; gap: 1rem; min-height: 42px; padding: 0 12px; border: 1px solid #0002; border-radius: 8px; font-weight: 750; box-shadow: inset 0 0 0 1px #ffffff30; }
  .contrast span:first-child { margin-right: auto; padding: 3px 6px; border-radius: 4px; background: #ffffffdd; color: #303438; font-size: .68rem; }
  .channels { padding: 3px 0; }
  .channel { display: grid; grid-template-columns: 20px 1fr 48px; align-items: center; gap: 9px; color: #536057; font: 700 .75rem var(--bf-font-body,sans-serif); }
  .channel input[type='range'] { width: 100%; height: 7px; margin: 0; appearance: none; border-radius: 999px; background: linear-gradient(to right,#e4e9e4,#52685b); cursor: pointer; }
  .channel input[type='number'] { width: 48px; height: 29px; box-sizing: border-box; padding: 0 3px; border: 1px solid #d9ded9; border-radius: 5px; background: white; color: #303438; text-align: center; font: 650 .72rem ui-monospace,monospace; }
  .palette { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; padding: 10px; border: 1px solid #edf0ed; border-radius: 8px; background: #f8f9f8; }
  .palette button:not(.sample) { width: 20px; height: 20px; border: 1px solid #0002; border-radius: 50%; cursor: pointer; }
  .palette button.chosen { outline: 2px solid #46534a; outline-offset: 2px; }
  .palette .sample { margin-left: auto; padding: 3px 6px; border: 0; border-radius: 4px; background: #e7ebe7; color: #46534a; font: 700 .68rem var(--bf-font-body,sans-serif); cursor: pointer; }
</style>
