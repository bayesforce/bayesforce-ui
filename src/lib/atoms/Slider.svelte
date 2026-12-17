<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  export type SliderValue = number | [number, number];
  let { value = $bindable<SliderValue>(0), min = 0, max = 100, step = 1, range = false, vertical = false, disabled = false, marks, showTooltip = true, tooltipFormatter, onChange, onChangeComplete, onChangeEnd, class: className = '', ...attributes }: Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'onchange'> & { value?: SliderValue; min?: number; max?: number; step?: number | null; range?: boolean; vertical?: boolean; disabled?: boolean; marks?: number[] | Record<number, string>; showTooltip?: boolean | 'always'; tooltipFormatter?: (value: number) => string; onChange?: (value: SliderValue) => void; onChangeComplete?: (value: SliderValue) => void; onChangeEnd?: (value: SliderValue) => void } = $props();
  let lower = $derived(Array.isArray(value) ? value[0] : value);
  let upper = $derived(Array.isArray(value) ? value[1] : value);
  let markList = $derived(Array.isArray(marks) ? marks.map((point) => [point, String(point)] as const) : Object.entries(marks ?? {}).map(([point, label]) => [Number(point), label] as const));
  const percent = (number: number) => max === min ? 0 : Math.min(100, Math.max(0, ((number - min) / (max - min)) * 100));
  function snap(number: number) { const bounded = Math.min(max, Math.max(min, number)); return step === null && markList.length ? markList.reduce((closest, [point]) => Math.abs(point - bounded) < Math.abs(closest - bounded) ? point : closest, markList[0][0]) : bounded; }
  function change(number: number, handle: 'lower' | 'upper' = 'upper') { const next = snap(number); value = range ? handle === 'lower' ? [Math.min(next, upper), upper] : [lower, Math.max(next, lower)] : next; onChange?.(value); }
  function complete() { onChangeComplete?.(value); onChangeEnd?.(value); }
</script>
<div {...attributes} class={`bf-slider ${vertical ? 'bf-slider--vertical' : ''} ${className}`} data-disabled={disabled} data-range={range}>
  <div class="bf-slider-track" style:--start={`${range ? percent(lower) : 0}%`} style:--end={`${percent(upper)}%`}>
    {#if range}<input type="range" aria-label="Minimum value" {min} max={upper} step={step ?? 1} {disabled} value={lower} oninput={(event) => change(Number(event.currentTarget.value), 'lower')} onchange={complete} />{/if}
    <input type="range" aria-label={range ? 'Maximum value' : 'Value'} min={range ? lower : min} {max} step={step ?? 1} {disabled} value={upper} oninput={(event) => change(Number(event.currentTarget.value))} onchange={complete} />
  </div>
  {#if showTooltip}<span class="bf-slider-value">{range ? `${tooltipFormatter?.(lower) ?? lower}–${tooltipFormatter?.(upper) ?? upper}` : tooltipFormatter?.(upper) ?? upper}</span>{/if}
  {#if markList.length}<div class="bf-slider-marks">{#each markList as [point, label]}<span style:left={`${percent(point)}%`}>{label}</span>{/each}</div>{/if}
</div>
<style>
.bf-slider { display: flex; align-items: center; gap: .7rem; position: relative; width: min(100%, 360px); min-height: 36px; color: #303832; font: 500 .78rem var(--bf-font-body, sans-serif); }.bf-slider[data-disabled='true'] { opacity: .5; }.bf-slider-track { position: relative; flex: 1; height: 6px; border-radius: 999px; background: linear-gradient(to right,#e1e6e1 var(--start),#3a453d var(--start),#3a453d var(--end),#e1e6e1 var(--end)); }.bf-slider input { position: absolute; top: -7px; left: 0; width: 100%; height: 20px; margin: 0; appearance: none; background: transparent; cursor: pointer; }.bf-slider input::-webkit-slider-thumb { width: 18px; height: 18px; appearance: none; border: 2px solid #3a453d; border-radius: 50%; background: white; box-shadow: 0 1px 4px #0002; }.bf-slider input::-moz-range-thumb { width: 14px; height: 14px; border: 2px solid #3a453d; border-radius: 50%; background: white; }.bf-slider input:focus-visible { outline: 2px solid #3a453d; outline-offset: 4px; }.bf-slider input:disabled { cursor: not-allowed; }.bf-slider-value { min-width: 2rem; font-variant-numeric: tabular-nums; }.bf-slider-marks { position: absolute; right: 2rem; bottom: -14px; left: 0; height: 14px; color: #737b75; font-size: .68rem; }.bf-slider-marks span { position: absolute; transform: translateX(-50%); }.bf-slider--vertical { width: 64px; height: 220px; flex-direction: column; }.bf-slider--vertical .bf-slider-track { width: 6px; height: 100%; flex: 1; background: linear-gradient(to top,#3a453d var(--end),#e1e6e1 var(--end)); }.bf-slider--vertical input { top: 0; left: -7px; width: 20px; height: 100%; writing-mode: vertical-lr; direction: rtl; }.bf-slider--vertical .bf-slider-marks { display: none; }
.bf-slider[data-range='true'] input { pointer-events: none; }
.bf-slider[data-range='true'] input::-webkit-slider-thumb { pointer-events: auto; }
.bf-slider[data-range='true'] input::-moz-range-thumb { pointer-events: auto; }
</style>
