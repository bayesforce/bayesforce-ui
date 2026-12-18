export type Placement = 'top' | 'bottom' | 'left' | 'right';

/** Move floating content out of clipping containers while keeping Svelte ownership. */
export function portal(node: HTMLElement) {
  document.body.appendChild(node);
  return { destroy() { node.remove(); } };
}

/** Flip when space runs out, then clamp the panel to the visible viewport. */
export function floatingPosition(anchor: HTMLElement, panel: HTMLElement, preferred: Placement, gap = 8, align: 'start' | 'center' = 'center') {
  const a = anchor.getBoundingClientRect();
  const p = panel.getBoundingClientRect();
  const margin = 12;
  const space = { top: a.top, bottom: innerHeight - a.bottom, left: a.left, right: innerWidth - a.right };
  const opposite: Record<Placement, Placement> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
  const needed = preferred === 'top' || preferred === 'bottom' ? p.height : p.width;
  const side = space[preferred] < needed + gap && space[opposite[preferred]] > space[preferred] ? opposite[preferred] : preferred;
  let top = side === 'top' ? a.top - p.height - gap : side === 'bottom' ? a.bottom + gap : a.top + (a.height - p.height) / 2;
  let left = side === 'left' ? a.left - p.width - gap : side === 'right' ? a.right + gap : align === 'start' ? a.left : a.left + (a.width - p.width) / 2;
  top = Math.max(margin, Math.min(top, innerHeight - p.height - margin));
  left = Math.max(margin, Math.min(left, innerWidth - p.width - margin));
  return { top, left, placement: side };
}

/** Keep trigger interaction on its actual button or link, never a nested button wrapper. */
export function triggerAction(node: HTMLElement, handlers: {
  click?: (event: MouseEvent) => void;
  contextmenu?: (event: MouseEvent) => void;
  keydown?: (event: KeyboardEvent) => void;
  enter?: () => void;
  leave?: () => void;
  focus?: () => void;
  blur?: () => void;
}) {
  const child = node.firstElementChild as HTMLElement | null;
  if (!child) return;
  let active = handlers;
  const click = (event: MouseEvent) => active.click?.(event);
  const contextmenu = (event: MouseEvent) => active.contextmenu?.(event);
  const keydown = (event: KeyboardEvent) => active.keydown?.(event);
  const enter = () => active.enter?.();
  const leave = (event: PointerEvent) => { if (!node.contains(event.relatedTarget as Node)) active.leave?.(); };
  const focus = () => active.focus?.();
  const blur = (event: FocusEvent) => { if (!node.contains(event.relatedTarget as Node)) active.blur?.(); };
  child.addEventListener('click', click);
  child.addEventListener('contextmenu', contextmenu);
  child.addEventListener('keydown', keydown);
  node.addEventListener('pointerenter', enter);
  node.addEventListener('pointerleave', leave);
  node.addEventListener('focusin', focus);
  node.addEventListener('focusout', blur);
  return {
    update(next: typeof handlers) { active = next; },
    destroy() {
      child.removeEventListener('click', click);
      child.removeEventListener('contextmenu', contextmenu);
      child.removeEventListener('keydown', keydown);
      node.removeEventListener('pointerenter', enter);
      node.removeEventListener('pointerleave', leave);
      node.removeEventListener('focusin', focus);
      node.removeEventListener('focusout', blur);
    }
  };
}
