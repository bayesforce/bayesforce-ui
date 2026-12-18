<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  export type SliderValue = number | [number, number];

  let {
    value = $bindable<SliderValue>(0),
    min = 0,
    max = 100,
    step = 1,
    range = false,
    vertical = false,
    disabled = false,
    marks,
    showTooltip = true,
    tooltipFormatter,
    onChange,
    onValueChange,
    onChangeComplete,
    onChangeEnd,
    class: className = '',
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'onchange'> & {
    value?: SliderValue;
    min?: number;
    max?: number;
    step?: number | null;
    range?: boolean;
    vertical?: boolean;
    disabled?: boolean;
    marks?: number[] | Record<number, string>;
    showTooltip?: boolean | 'always';
    tooltipFormatter?: (value: number) => string;
    onChange?: (value: SliderValue) => void;
    onValueChange?: (value: SliderValue) => void;
    onChangeComplete?: (value: SliderValue) => void;
    onChangeEnd?: (value: SliderValue) => void;
  } = $props();

  const clamp = (number: number) => Math.min(max, Math.max(min, number));
  let lower = $derived(clamp(Array.isArray(value) ? Math.min(...value) : value));
  let upper = $derived(clamp(Array.isArray(value) ? Math.max(...value) : value));
  let markList = $derived(
    Array.isArray(marks)
      ? marks.map((point) => [point, String(point)] as const)
      : Object.entries(marks ?? {}).map(([point, label]) => [Number(point), label] as const)
  );

  const percent = (number: number) => max === min ? 0 : Math.min(100, Math.max(0, ((number - min) / (max - min)) * 100));
  // A native range thumb travels between inset endpoints. Align the fill with those thumb centers.
  const thumbPosition = (number: number) => {
    const ratio = percent(number) / 100;
    return `calc(${ratio * 100}% + ${9 * (1 - 2 * ratio)}px)`;
  };
  function snap(number: number) {
    const bounded = clamp(number);
    if (step === null && markList.length) {
      return markList.reduce((closest, [point]) => Math.abs(point - bounded) < Math.abs(closest - bounded) ? point : closest, markList[0][0]);
    }
    return bounded;
  }
  function change(event: Event, handle: 'lower' | 'upper' = 'upper') {
    const input = event.currentTarget as HTMLInputElement;
    const next = snap(Number(input.value));
    const bounded = range ? (handle === 'lower' ? Math.min(next, upper) : Math.max(next, lower)) : next;
    // Reset the DOM thumb immediately when a drag attempts to cross the other handle.
    input.value = String(bounded);
    value = range ? (handle === 'lower' ? [bounded, upper] : [lower, bounded]) : bounded;
    onChange?.(value);
    onValueChange?.(value);
  }
  function complete() {
    onChangeComplete?.(value);
    onChangeEnd?.(value);
  }
</script>

<div {...attributes} class={`bf-slider ${vertical ? 'bf-slider--vertical' : ''} ${className}`} data-disabled={disabled} data-range={range}>
  <div class="bf-slider-track">
    <span class="bf-slider-fill" style:--start={thumbPosition(range ? lower : min)} style:--end={thumbPosition(upper)}></span>
    {#if range}
      <input type="range" aria-label="Minimum value" {min} {max} step={step ?? 1} {disabled} value={lower} oninput={(event) => change(event, 'lower')} onchange={complete} />
    {/if}
    <input type="range" aria-label={range ? 'Maximum value' : 'Value'} {min} {max} step={step ?? 1} {disabled} value={upper} oninput={change} onchange={complete} />
  </div>
  {#if showTooltip}
    <span class="bf-slider-value">{range ? `${tooltipFormatter?.(lower) ?? lower}–${tooltipFormatter?.(upper) ?? upper}` : tooltipFormatter?.(upper) ?? upper}</span>
  {/if}
  {#if markList.length}
    <div class="bf-slider-marks">{#each markList as [point, label]}<span style:left={thumbPosition(point)}>{label}</span>{/each}</div>
  {/if}
</div>

<style>
  .bf-slider { display: flex; align-items: center; gap: .7rem; position: relative; width: min(100%, 360px); min-height: 36px; color: #303832; font: 500 .78rem var(--bf-font-body, sans-serif); }
  .bf-slider[data-disabled='true'] { opacity: .5; }
  .bf-slider-track { position: relative; flex: 1; height: 6px; border-radius: 999px; background: #e1e6e1; }
  .bf-slider-fill { position: absolute; top: 0; bottom: 0; left: var(--start); right: calc(100% - var(--end)); border-radius: inherit; background: #3a453d; }
  .bf-slider input { position: absolute; top: -7px; left: 0; width: 100%; height: 20px; margin: 0; appearance: none; background: transparent; cursor: pointer; }
  .bf-slider input::-webkit-slider-thumb { width: 18px; height: 18px; appearance: none; border: 2px solid #3a453d; border-radius: 50%; background: white; box-shadow: 0 1px 4px #0002; }
  .bf-slider input::-moz-range-thumb { width: 14px; height: 14px; border: 2px solid #3a453d; border-radius: 50%; background: white; }
  .bf-slider input:focus-visible { outline: 2px solid #3a453d; outline-offset: 4px; }
  .bf-slider input:disabled { cursor: not-allowed; }
  .bf-slider-value { min-width: 2rem; font-variant-numeric: tabular-nums; }
  .bf-slider-marks { position: absolute; right: 2rem; bottom: -14px; left: 0; height: 14px; color:#536158; font-size: .68rem; }
  .bf-slider-marks span { position: absolute; transform: translateX(-50%); }
  .bf-slider--vertical { width: 64px; height: 220px; flex-direction: column; }
  .bf-slider--vertical .bf-slider-track { width: 6px; height: 100%; flex: 1; }
  .bf-slider--vertical .bf-slider-fill { top: calc(100% - var(--end)); bottom: var(--start); right: 0; left: 0; }
  .bf-slider--vertical input { top: 0; left: -7px; width: 20px; height: 100%; writing-mode: vertical-lr; direction: rtl; }
  .bf-slider--vertical .bf-slider-marks { display: none; }
  .bf-slider[data-range='true'] input { pointer-events: none; }
  .bf-slider[data-range='true'] input::-webkit-slider-thumb { pointer-events: auto; }
  .bf-slider[data-range='true'] input::-moz-range-thumb { pointer-events: auto; }
</style>
