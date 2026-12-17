<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import { floatingPosition, portal, triggerAction, type Placement } from './floating.js';
  let { content, children, placement = 'top', disabled = false, class: className = '' }: { content: string; children: Snippet; placement?: Placement; disabled?: boolean; class?: string } = $props();
  let open = $state(false);
  let anchor: HTMLElement;
  let panel = $state<HTMLElement>();
  let top = $state(0), left = $state(0), positioned = $state(false);
  let id = $props.id();
  function hide() { open = false; positioned = false; }
  function reposition() { if (anchor && panel) { const position = floatingPosition(anchor, panel, placement, 7); top = position.top; left = position.left; positioned = true; } }
  $effect(() => {
    const child = anchor?.firstElementChild;
    if (child) { if (open) child.setAttribute('aria-describedby', id); else child.removeAttribute('aria-describedby'); }
  });
  $effect(() => {
    if (!open || disabled || !content) return;
    tick().then(reposition);
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') hide(); };
    document.addEventListener('keydown', key);
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => { document.removeEventListener('keydown', key); window.removeEventListener('resize', reposition); window.removeEventListener('scroll', reposition, true); };
  });
</script>

<div class={`bf-floating-trigger ${className}`} bind:this={anchor} use:triggerAction={{ enter: () => { if (!disabled && content) open = true; }, leave: hide, focus: () => { if (!disabled && content) open = true; }, blur: hide }}>
  {@render children()}
</div>
{#if open && !disabled && content}
  <div id={id} bind:this={panel} use:portal class="bf-tooltip" role="tooltip" style:top={`${top}px`} style:left={`${left}px`} style:visibility={positioned ? 'visible' : 'hidden'}>{content}</div>
{/if}
