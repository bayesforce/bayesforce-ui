<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  export type ScoreGrade = { score: number; letter?: string; label?: string };
  let { grades = 5, value = $bindable<number | undefined>(), onValueChange, onChange, variant = 'boxes', showLetters = true, size = 'md', disabled = false, readOnly = false, error = false, class: className = '' }: { grades?: number | ScoreGrade[]; value?: number; onValueChange?: (score: number) => void; onChange?: (grade: ScoreGrade) => void; variant?: 'boxes' | 'stars' | 'pills'; showLetters?: boolean; size?: 'sm' | 'md' | 'lg'; disabled?: boolean; readOnly?: boolean; error?: boolean | string; class?: string } = $props();
  let gradeList = $derived<ScoreGrade[]>(typeof grades === 'number' ? Array.from({ length: Math.max(0, grades) }, (_, index) => ({ score: index + 1 })) : grades);
  let selected = $derived(value ?? 0);
  let hovered = $state(0);
  function choose(grade: ScoreGrade) { if (disabled || readOnly) return; value = grade.score; onValueChange?.(grade.score); onChange?.(grade); }
</script>
<div class={`bf-score bf-score--${variant} bf-score--${size} ${className}`} data-error={Boolean(error)} role="group" aria-label="Score">
  {#each gradeList as grade (grade.score)}
    <button type="button" disabled={disabled || readOnly} class:active={grade.score <= (hovered || selected)} aria-label={grade.label ?? `Score ${grade.score}`} aria-pressed={selected === grade.score} title={grade.label} onmouseenter={() => hovered = grade.score} onmouseleave={() => hovered = 0} onclick={() => choose(grade)}>
      {#if variant === 'stars'}<Icon name="Star" size={size === 'sm' ? 18 : size === 'lg' ? 28 : 22} />{:else}{showLetters && grade.letter ? grade.letter : grade.score}{/if}
    </button>
  {/each}
</div>
<style>.bf-score { display: inline-flex; align-items: center; gap: .25rem; }.bf-score button { display: inline-flex; align-items: center; justify-content: center; min-width: 36px; height: 36px; padding: .4rem; border: 1px solid #d9ded9; border-radius: 6px; background: white; color: #59645d; cursor: pointer; font: 650 .85rem var(--bf-font-body,sans-serif); }.bf-score--pills button { border-radius: 999px; }.bf-score--stars button { min-width: 32px; padding: .2rem; border: 0; background: transparent; }.bf-score--stars button :global(svg) { fill: transparent; transition: fill .15s, stroke .15s; }.bf-score button.active { border-color: #3a453d; background: #e9eeea; color: #28302b; }.bf-score--stars button.active { background: transparent; color: #b47a20; }.bf-score--stars button.active :global(svg) { fill: #e3a53f; }.bf-score button:focus-visible { outline: 2px solid #3a453d; outline-offset: 2px; }.bf-score button:disabled { cursor: default; opacity: .6; }.bf-score--sm button { min-width: 30px; height: 30px; }.bf-score--lg button { min-width: 44px; height: 44px; }.bf-score[data-error='true'] button { border-color: #b7656a; }</style>
