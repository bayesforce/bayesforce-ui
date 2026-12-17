<script lang="ts">
  import type { BadgeIconName } from './types.js';
  let { name, size = 14 }: { name: BadgeIconName; size?: number } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  {#if name === 'Check'}<path d="m5 12 4 4L19 6" />
  {:else if name === 'AlertCircle'}<circle cx="12" cy="12" r="9" /><path d="M12 7v6m0 4h.01" />
  {:else if name === 'Clock'}<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
  {:else if name === 'InfoCircle'}<circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10h.01" />
  {:else if name === 'Star'}<path d="m12 2 3.1 6.4 7 .9-5.1 5 .9 7-5.9-3.3-5.9 3.3.9-7-5.1-5 7-.9Z" />
  {:else if name === 'Code'}<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14" />
  {:else if name === 'Tag'}<path d="M20 13 12 21 3 12V4h8l9 9Z" /><circle cx="7.5" cy="8.5" r="1" />
  {:else if name === 'Lock'}<rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" />{/if}
</svg>
