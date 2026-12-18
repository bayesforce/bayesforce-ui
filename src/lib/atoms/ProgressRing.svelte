<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  export type ProgressRingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  export type ProgressRingSection = { value: number; color?: string; tooltip?: string };
  let { value = 0, sections, label, size = 'md', thickness, color = '#3A453D', trackColor = '#E4E8E4', roundCaps = true, class: className = '', classNames = {}, ...attributes }: Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'color'> & { value?: number; sections?: ProgressRingSection[]; label?: string; size?: ProgressRingSize | number; thickness?: number; color?: string; trackColor?: string; roundCaps?: boolean; classNames?: { root?: string; svg?: string; track?: string; circle?: string; label?: string } } = $props();
  const sizes = { xs: 36, sm: 54, md: 84, lg: 120, xl: 160 } as const;
  let diameter = $derived(typeof size === 'number' ? size : sizes[size]);
  let stroke = $derived(thickness ?? Math.max(3, Math.round(diameter / 12)));
  let radius = $derived((diameter - stroke) / 2);
  let circumference = $derived(2 * Math.PI * radius);
  let segments = $derived(sections ?? [{ value, color }]);
  let total = $derived(Math.min(100, Math.max(0, sections ? sections.reduce((sum, segment) => sum + segment.value, 0) : value)));
  let offsets = $derived(segments.map((_, index) => Math.min(100, segments.slice(0, index).reduce((sum, segment) => sum + Math.min(100, Math.max(0, segment.value)), 0))));
  let lengths = $derived(segments.map((segment, index) => Math.min(100 - offsets[index], Math.min(100, Math.max(0, segment.value)))));
</script>
<div {...attributes} class={`bf-progress-ring ${className} ${classNames.root ?? ''}`} style:width={`${diameter}px`} style:height={`${diameter}px`} role="progressbar" aria-label={label ?? 'Progress'} aria-valuemin="0" aria-valuemax="100" aria-valuenow={total}>
  <svg class={classNames.svg ?? ''} width={diameter} height={diameter} viewBox={`0 0 ${diameter} ${diameter}`} aria-hidden="true">
    <circle class={classNames.track ?? ''} cx={diameter / 2} cy={diameter / 2} r={radius} stroke={trackColor} stroke-width={stroke} fill="none" />
    {#each segments as segment, index}<circle class={`bf-progress-ring-segment ${classNames.circle ?? ''}`} cx={diameter / 2} cy={diameter / 2} r={radius} stroke={segment.color ?? color} stroke-width={stroke} stroke-dasharray={`${lengths[index] / 100 * circumference} ${circumference}`} stroke-dashoffset={-offsets[index] / 100 * circumference} stroke-linecap={roundCaps ? 'round' : 'butt'} fill="none"><title>{segment.tooltip ?? `${segment.value}%`}</title></circle>{/each}
  </svg>
  {#if label}<span class={`bf-progress-ring-label ${classNames.label ?? ''}`}>{label}</span>{/if}
</div>
