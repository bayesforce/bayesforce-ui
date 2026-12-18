import type { IconName } from '../atoms/iconCatalogue.js';
export type SelectOption = { value: string; label: string; disabled?: boolean; group?: string; icon?: IconName; description?: string };
export type SelectSize = 'sm' | 'md' | 'lg';
export type SelectClassNames = { root?: string; label?: string; control?: string; menu?: string; option?: string; error?: string; helper?: string };
