<script lang="ts">import type { Snippet } from 'svelte';import type { HTMLAttributes } from 'svelte/elements';let { children, class: className = '', ...attributes }: HTMLAttributes<HTMLDivElement> & { children: Snippet } = $props();</script>
<div {...attributes} class={`bf-field-description ${className}`}>{@render children()}</div>
