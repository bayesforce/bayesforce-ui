<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import JSONNode from './JSONNode.svelte';
  type Path = (string | number)[];
  let { name, value, path, depth = 0, readOnly = false, onSet, onDelete, onRename, onAdd }: {
    name: string; value: unknown; path: Path; depth?: number; readOnly?: boolean;
    onSet: (path: Path, value: unknown) => void;
    onDelete: (path: Path) => void;
    onRename: (path: Path, name: string) => void;
    onAdd: (path: Path, name: string, kind: string) => void;
  } = $props();
  let expanded = $state(true);
  let adding = $state(false);
  let newKey = $state('');
  let newKind = $state('string');
  let invalid = $state(false);
  let kind = $derived(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value);
  let isContainer = $derived(kind === 'object' || kind === 'array');
  let entries = $derived(isContainer ? Object.entries(value as Record<string, unknown>) : []);
  function commit(text: string) {
    if (kind === 'string') { onSet(path, text); invalid = false; return; }
    if (kind === 'number') { const next = Number(text); invalid = !text.trim() || !Number.isFinite(next); if (!invalid) onSet(path, next); }
  }
  function changeKind(next: string) {
    const defaults: Record<string, unknown> = { string: '', number: 0, boolean: false, null: null, object: {}, array: [] };
    onSet(path, defaults[next]);
  }
  function add() { if (kind === 'object' && !newKey.trim()) return; onAdd(path, newKey.trim(), newKind); newKey = ''; adding = false; }
</script>
<div class="bf-json-node" style={`--bf-json-depth:${depth}`} role="treeitem" aria-selected="false" aria-expanded={isContainer ? expanded : undefined}>
  <div class="bf-json-node__row">
    {#if isContainer}<button type="button" class="bf-json-node__chevron" aria-label={`${expanded ? 'Collapse' : 'Expand'} ${name}`} onclick={() => expanded = !expanded}><Icon name={expanded ? 'ArrowDown' : 'ArrowRight'} size="xs" /></button>{:else}<span class="bf-json-node__spacer"></span>{/if}
    {#if path.length && typeof path.at(-1) === 'string' && !readOnly}<input class="bf-json-node__key" aria-label={`Key ${name}`} value={name} onchange={(event) => onRename(path, event.currentTarget.value)} />{:else}<strong class="bf-json-node__key">{name}</strong>{/if}
    <span class="bf-json-node__colon">:</span>
    {#if isContainer}<span class="bf-json-node__summary">{kind === 'array' ? `[${entries.length}]` : `{${entries.length}}`}</span>
    {:else if kind === 'boolean'}<select aria-label={`Value of ${name}`} value={String(value)} disabled={readOnly} onchange={(event) => onSet(path, event.currentTarget.value === 'true')}><option value="true">true</option><option value="false">false</option></select>
    {:else if kind === 'null'}<span class="bf-json-node__null">null</span>
    {:else}<input class="bf-json-node__value" aria-label={`Value of ${name}`} value={String(value)} readonly={readOnly} aria-invalid={invalid} oninput={(event) => commit(event.currentTarget.value)} />{/if}
    {#if !readOnly}<div class="bf-json-node__actions">{#if isContainer}<button type="button" aria-label={`Add to ${name}`} onclick={() => adding = !adding}><Icon name="Add" size="xs" /></button>{/if}<select aria-label={`Type of ${name}`} value={kind} onchange={(event) => changeKind(event.currentTarget.value)}><option value="string">string</option><option value="number">number</option><option value="boolean">boolean</option><option value="null">null</option><option value="object">object</option><option value="array">array</option></select>{#if path.length}<button type="button" aria-label={`Delete ${name}`} onclick={() => onDelete(path)}><Icon name="Close" size="xs" /></button>{/if}</div>{/if}
  </div>
  {#if expanded && isContainer}<div role="group" class="bf-json-node__children">{#each entries as [key, child] (key)}<JSONNode name={key} value={child} path={[...path, kind === 'array' ? Number(key) : key]} depth={depth + 1} {readOnly} {onSet} {onDelete} {onRename} {onAdd} />{:else}<p class="bf-json-node__empty">Empty {kind}</p>{/each}
    {#if adding}<form class="bf-json-node__add" onsubmit={(event) => { event.preventDefault(); add(); }}>{#if kind === 'object'}<input bind:value={newKey} aria-label="New key" placeholder="Key" />{/if}<select bind:value={newKind} aria-label="New value type"><option value="string">string</option><option value="number">number</option><option value="boolean">boolean</option><option value="null">null</option><option value="object">object</option><option value="array">array</option></select><button type="submit">Add</button><button type="button" onclick={() => adding = false}>Cancel</button></form>{/if}
  </div>{/if}
</div>
