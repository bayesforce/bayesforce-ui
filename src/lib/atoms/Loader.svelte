<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  let { size = 'md', color = 'primary', class: className = '', classNames = {}, 'aria-label': label = 'Loading', ...attributes }: HTMLAttributes<HTMLSpanElement> & { size?: 'sm' | 'md' | 'lg'; color?: 'primary' | 'neutral' | 'white'; classNames?: { root?: string } } = $props();
</script>
<span {...attributes} class={`bf-loader bf-loader--${size} bf-loader--${color} ${className} ${classNames.root ?? ''}`} role="status" aria-label={label}></span>
