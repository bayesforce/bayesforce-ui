import type { IconName } from '../atoms/iconCatalogue.js';
import type { Snippet } from 'svelte';

export type DropdownAnchor = Pick<HTMLElement, 'getBoundingClientRect'>;

export type DropdownKey = string | number;
export type DropdownTrigger = 'click' | 'hover' | 'contextMenu';
export type DropdownPlacement = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight' | 'rightTop' | 'rightBottom' | 'leftTop' | 'leftBottom';

export type DropdownMenuItem = {
  key: DropdownKey;
  label?: string | Snippet;
  icon?: IconName | Snippet;
  shortcut?: string;
  truncate?: boolean;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  type?: 'item' | 'divider' | 'group';
  children?: DropdownMenuItem[];
  onClick?: (item: DropdownMenuItem) => void;
};

export type DropdownClassNames = {
  root?: string;
  overlay?: string;
  header?: string;
  footer?: string;
  menu?: string;
  item?: string;
};

/** Match the requested edge, flip to the opposite side if needed, then clamp to the viewport. */
export function dropdownPosition(anchor: DropdownAnchor, panel: HTMLElement, requested: DropdownPlacement, gap = 7) {
  const a = anchor.getBoundingClientRect();
  const p = panel.getBoundingClientRect();
  const margin = 12;
  let placement = requested;
  let side: 'top' | 'bottom' | 'left' | 'right' = requested.startsWith('bottom') ? 'bottom' : requested.startsWith('top') ? 'top' : requested.startsWith('right') ? 'right' : 'left';
  const reverse = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
  const space = { top: a.top, bottom: innerHeight - a.bottom, left: a.left, right: innerWidth - a.right };
  const needed = side === 'top' || side === 'bottom' ? p.height : p.width;
  if (space[side] < needed + gap && space[reverse[side]] > space[side]) {
    side = reverse[side];
    placement = `${side}${requested.endsWith('Left') ? 'Left' : requested.endsWith('Right') ? 'Right' : requested.endsWith('Bottom') ? 'Bottom' : 'Top'}` as DropdownPlacement;
  }
  const x = side === 'left' ? a.left - p.width - gap : side === 'right' ? a.right + gap : requested.endsWith('Right') ? a.right - p.width : a.left;
  const y = side === 'top' ? a.top - p.height - gap : side === 'bottom' ? a.bottom + gap : requested.endsWith('Bottom') ? a.bottom - p.height : a.top;
  const left = Math.max(margin, Math.min(x, innerWidth - p.width - margin));
  const top = Math.max(margin, Math.min(y, innerHeight - p.height - margin));
  const arrowX = Math.max(18, Math.min(a.left + a.width / 2 - left, p.width - 18));
  const arrowY = Math.max(18, Math.min(a.top + a.height / 2 - top, p.height - 18));
  return { left, top, placement, arrowX, arrowY };
}
