import type { Snippet } from 'svelte';
import type { IconName } from '../atoms/iconCatalogue.js';

export type SidebarItem = {
  id: string;
  label: string | Snippet;
  icon?: IconName;
  href?: string;
  badge?: string | number;
  disabled?: boolean;
  onClick?: (event: MouseEvent, item: SidebarItem) => void;
  items?: SidebarItem[];
  external?: boolean;
};
export type SidebarGroup = { title?: string; items: SidebarItem[] };
export type SidebarVariant = 'default' | 'subtle' | 'dark';
export type SidebarClassNames = {
  root?: string; header?: string; content?: string; group?: string; groupLabel?: string;
  item?: string; activeItem?: string; subItem?: string; activeSubItem?: string;
  icon?: string; label?: string; badge?: string; caret?: string; footer?: string; collapseButton?: string;
};

export function sidebarGroups(items: SidebarGroup[] | SidebarItem[]): SidebarGroup[] {
  if (!items.length) return [];
  return 'id' in items[0] ? [{ items: items as SidebarItem[] }] : items as SidebarGroup[];
}

export function activeAncestors(groups: SidebarGroup[], activeId: string): string[] {
  function find(nodes: SidebarItem[], path: string[]): string[] {
    for (const node of nodes) {
      if (node.id === activeId) return path;
      const childPath = find(node.items ?? [], [...path, node.id]);
      if (childPath.length) return childPath;
    }
    return [];
  }
  for (const group of groups) {
    const path = find(group.items, []);
    if (path.length) return path;
  }
  return [];
}
