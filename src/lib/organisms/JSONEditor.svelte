<script lang="ts">
  import { onDestroy } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import CodeEditor from './CodeEditor.svelte';
  import JSONNode from './JSONNode.svelte';
  /** Data supported by JSON.parse/JSON.stringify and the tree editor. */
  export type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };
  type Path = (string | number)[];
  let { value = $bindable<JsonValue>({}), onValueChange, onChange, readOnly = false, label = 'JSON', mode = 'tree', variant = 'light', class: className = '' }: {
    value?: JsonValue; onValueChange?: (value: JsonValue) => void; onChange?: (value: JsonValue) => void; readOnly?: boolean;
    label?: string; mode?: 'tree' | 'raw'; variant?: 'dark' | 'light' | 'minimal'; class?: string;
  } = $props();
  let text = $state('');
  let error = $state('');
  let raw = $state(false);
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  onDestroy(() => clearTimeout(copyTimer));
  $effect(() => { raw = mode === 'raw'; });
  $effect(() => { const next = JSON.stringify(value, null, 2) ?? 'null'; if (next !== text && !error) text = next; });
  function update(next: string) {
    text = next;
    try { const parsed: JsonValue = JSON.parse(next); error = ''; emit(parsed); }
    catch (e) { error = e instanceof Error ? e.message : 'Invalid JSON'; }
  }
  function clone(): unknown { return JSON.parse(JSON.stringify(value)); }
  function parentAt(root: unknown, path: Path): Record<string, unknown> | unknown[] | undefined {
    let node = root;
    for (const key of path) { if (!node || typeof node !== 'object') return; node = (node as Record<string, unknown>)[key]; }
    return node && typeof node === 'object' ? node as Record<string, unknown> | unknown[] : undefined;
  }
  function emit(next: JsonValue) { value = next; onValueChange?.(next); onChange?.(next); }
  function setAt(path: Path, nextValue: unknown) {
    if (!path.length) { emit(nextValue as JsonValue); return; }
    const next = clone(); const parent = parentAt(next, path.slice(0, -1));
    if (!parent) return;
    (parent as Record<string, unknown>)[path.at(-1)!] = nextValue;
    emit(next as JsonValue);
  }
  function deleteAt(path: Path) {
    const next = clone(); const parent = parentAt(next, path.slice(0, -1)); const key = path.at(-1)!;
    if (!parent) return;
    if (Array.isArray(parent)) parent.splice(Number(key), 1);
    else delete parent[String(key)];
    emit(next as JsonValue);
  }
  function renameAt(path: Path, name: string) {
    const key = path.at(-1)!;
    const trimmed = name.trim();
    if (!trimmed || trimmed === key) return;
    const next = clone(); const parent = parentAt(next, path.slice(0, -1));
    if (!parent || Array.isArray(parent) || Object.hasOwn(parent, trimmed)) return;
    const old = parent[String(key)]; delete parent[String(key)]; parent[trimmed] = old;
    emit(next as JsonValue);
  }
  function addAt(path: Path, name: string, kind: string) {
    const defaults: Record<string, unknown> = { string: '', number: 0, boolean: false, null: null, object: {}, array: [] };
    const next = clone(); const parent = parentAt(next, path);
    if (!parent) return;
    if (Array.isArray(parent)) parent.push(defaults[kind]);
    else if (name && !Object.hasOwn(parent, name)) parent[name] = defaults[kind];
    else return;
    emit(next as JsonValue);
  }
  async function copyRaw() {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => copied = false, 1800);
    } catch { copied = false; }
  }
</script>
<div class={`bf-json-editor bf-json-editor--${variant} ${className}`}><header><span><Icon name="Code" size="sm" /><strong>{label}</strong></span><div class="bf-json-editor__header-actions">{#if raw}<span class="bf-json-editor__language">JSON</span><button type="button" aria-label={copied ? 'Copied JSON' : 'Copy JSON'} onclick={() => void copyRaw()}><Icon name={copied ? 'Check' : 'Copy'} size="sm" />{copied ? 'Copied' : 'Copy'}</button>{/if}<button type="button" aria-pressed={raw} onclick={() => raw = !raw}>{raw ? 'Tree view' : 'Raw JSON'}</button></div></header>
  {#if raw}<CodeEditor value={text} language="json" {readOnly} label={label} {variant} showHeader={false} showStatusFooter={false} onChange={update} />
  {:else}<div class="bf-json-editor__tree" role="tree" aria-label={label}><JSONNode name="root" {value} path={[]} {readOnly} onSet={setAt} onDelete={deleteAt} onRename={renameAt} onAdd={addAt} /></div>{/if}
  {#if error}<p class="bf-json-editor__error" role="alert">{error}</p>{/if}
</div>
