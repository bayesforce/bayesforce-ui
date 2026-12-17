<script lang="ts">import type { HTMLAttributes } from 'svelte/elements';import Icon from './Icon.svelte';let { tooltip, class: className = '', ...attributes }: HTMLAttributes<HTMLSpanElement> & { tooltip?: string } = $props();</script>
<span {...attributes} class={className} title={tooltip} aria-label={tooltip}><Icon name="HelpCircle" size={14} /></span>
