<script lang="ts">
  import { onMount, tick, type Snippet } from 'svelte';
  import { floatingPosition, portal } from './floating.js';

  let { anchor, id, onClose, children, class: className = '', role = 'presentation', ariaLabel, autoFocus = false }: { anchor: HTMLElement; id?: string; onClose: () => void; children: Snippet; class?: string; role?: 'presentation' | 'dialog'; ariaLabel?: string; autoFocus?: boolean } = $props();
  let panel: HTMLElement;
  let top = $state(0), left = $state(0), positioned = $state(false);

  function reposition() {
    if (!anchor || !panel) return;
    panel.style.minWidth = `${anchor.getBoundingClientRect().width}px`;
    const position = floatingPosition(anchor, panel, 'bottom', 7, 'start');
    top = position.top;
    left = position.left;
    positioned = true;
  }
  onMount(() => {
    void tick().then(() => { reposition(); if (autoFocus) panel.querySelector<HTMLElement>('button:not(:disabled),input:not(:disabled)')?.focus(); });
    const outside = (event: PointerEvent) => { if (!anchor.contains(event.target as Node) && !panel.contains(event.target as Node)) onClose(); };
    const focus = (event: FocusEvent) => { if (!anchor.contains(event.target as Node) && !panel.contains(event.target as Node)) onClose(); };
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.preventDefault(); onClose(); anchor.querySelector<HTMLElement>('button,[tabindex]')?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', focus);
    document.addEventListener('keydown', key);
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('keydown', key);
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
    };
  });
</script>

<div {id} bind:this={panel} use:portal class={`bf-select-overlay ${className}`} {role} aria-label={role === 'dialog' ? ariaLabel ?? 'Selection options' : undefined} style:top={`${top}px`} style:left={`${left}px`} style:visibility={positioned ? 'visible' : 'hidden'}>
  {@render children()}
</div>
