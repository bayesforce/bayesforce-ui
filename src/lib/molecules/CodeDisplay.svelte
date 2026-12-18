<script lang="ts">
  import { onDestroy } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Icon from '../atoms/Icon.svelte';
  import { highlightCodeLines } from './codeHighlight.js';

  export type HighlightColor = 'red' | 'green' | 'grey' | 'yellow' | 'blue';
  export type CodeLineHighlight = { line: number; color?: HighlightColor; type?: 'add' | 'remove' | 'highlight'; note?: string };
  export type CodeDisplayVariant = 'dark' | 'light' | 'minimal';
  type Slots = { root?: string; header?: string; filename?: string; badge?: string; copyBtn?: string; body?: string; gutter?: string; code?: string; annotation?: string };

  let {
    code,
    language = 'typescript',
    syntaxHighlight = true,
    filename,
    diffMode = false,
    highlightLines = [],
    focusLines,
    lineAnnotations = {},
    startingLineNumber = 1,
    wrapLines = true,
    showLineNumbers = true,
    showCopy = true,
    showLanguageBadge = true,
    maxHeight,
    variant = 'dark',
    class: className = '',
    classNames = {},
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    code: string;
    language?: string;
    syntaxHighlight?: boolean;
    filename?: string;
    diffMode?: boolean;
    highlightLines?: (number | CodeLineHighlight)[];
    focusLines?: number[];
    lineAnnotations?: Record<number, string>;
    startingLineNumber?: number;
    wrapLines?: boolean;
    showLineNumbers?: boolean;
    showCopy?: boolean;
    showLanguageBadge?: boolean;
    maxHeight?: number | string;
    variant?: CodeDisplayVariant;
    classNames?: Slots;
  } = $props();

  let copied = $state<'idle' | 'copied' | 'error'>('idle');
  let resetTimer: ReturnType<typeof setTimeout> | undefined;
  onDestroy(() => { if (resetTimer) clearTimeout(resetTimer); });

  let lines = $derived(code.split('\n'));
  let highlighted = $derived(highlightCodeLines(code, language, syntaxHighlight));
  let highlights = $derived(new Map<number, CodeLineHighlight>(highlightLines.map((item) =>
    typeof item === 'number' ? [item, { line: item, color: 'green' }] : [item.line, item]
  )));
  let focused = $derived(new Set(focusLines ?? []));
  let height = $derived(typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight);

  // A visual continuation starts where the first code character of its source line starts.
  // Tabs follow the same two-column stops used by the code block's CSS tab-size.
  function indentationColumns(line: string): number {
    let columns = 0;
    for (const character of line) {
      if (character === ' ') columns += 1;
      else if (character === '\t') columns += 2 - (columns % 2);
      else break;
    }
    return columns;
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      copied = 'copied';
    } catch {
      copied = 'error';
    }
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => copied = 'idle', 2000);
  }
</script>

<div {...attributes} class={`bf-code-display bf-code-display--${variant} ${wrapLines ? 'bf-code-display--wrap' : ''} ${className} ${classNames.root ?? ''}`}>
  {#if filename || showLanguageBadge || showCopy}
    <div class={`bf-code-display-header ${classNames.header ?? ''}`}>
      <div class="bf-code-display-meta">
        {#if filename}<span class={`bf-code-display-filename ${classNames.filename ?? ''}`}><Icon name="File" size={14} />{filename}</span>{/if}
        {#if showLanguageBadge}<span class={`bf-code-display-badge ${classNames.badge ?? ''}`}>{language}</span>{/if}
      </div>
      {#if showCopy}
        <button type="button" class={`bf-code-display-copy ${classNames.copyBtn ?? ''}`} aria-label="Copy code snippet" onclick={copyCode}>
          <Icon name={copied === 'copied' ? 'CheckCircle' : 'Copy'} size={14} />
          {copied === 'copied' ? 'Copied' : copied === 'error' ? 'Copy failed' : 'Copy'}
        </button>
      {/if}
    </div>
  {/if}

  <div class={`bf-code-display-body ${classNames.body ?? ''}`} style:max-height={height}>
    {#each lines as rawLine, index}
      {@const lineNumber = startingLineNumber + index}
      {@const highlight = highlights.get(lineNumber)}
      {@const change = highlight?.type === 'add' || highlight?.type === 'remove' ? highlight.type : diffMode && rawLine.startsWith('+') ? 'add' : diffMode && rawLine.startsWith('-') ? 'remove' : undefined}
      {@const note = highlight?.note ?? lineAnnotations[lineNumber]}
      <div class={`bf-code-display-line ${change ? `bf-code-display-line--${change}` : ''} ${highlight?.color ? `bf-code-display-line--${highlight.color}` : ''} ${focused.size && !focused.has(lineNumber) ? 'bf-code-display-line--dimmed' : ''}`} data-line-numbers={showLineNumbers}>
        {#if note}<div class={`bf-code-display-annotation ${classNames.annotation ?? ''}`} role="note"><Icon name="InfoCircle" size={14} />{note}</div>{/if}
        {#if showLineNumbers}<span class={`bf-code-display-gutter ${classNames.gutter ?? ''}`} aria-hidden="true">{change === 'add' ? '+' : change === 'remove' ? '−' : lineNumber}</span>{/if}
        <code class={`bf-code-display-code ${classNames.code ?? ''}`} style={`--bf-code-indent: ${indentationColumns(rawLine)}ch`}>{@html highlighted[index] ?? ''}</code>
      </div>
    {/each}
  </div>
</div>

<style>
  .bf-code-display { --code-bg: #22262a; --code-surface: #2b3035; --code-text: #edf0ee; --code-muted: #a6aeaa; --code-border: #3b4144; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--code-border); border-radius: 10px; background: var(--code-bg); color: var(--code-text); font: 13px/1.6 ui-monospace, SFMono-Regular, Consolas, monospace; box-shadow: 0 4px 18px rgb(32 33 36 / 8%); }
  .bf-code-display--light { --code-bg: #fbfcfb; --code-surface: #f2f4f2; --code-text: #27302b; --code-muted: #4b5851; --code-border: #e2e6e2; }
  .bf-code-display--minimal { --code-bg: transparent; --code-surface: transparent; --code-text: #27302b; --code-muted: #4b5851; --code-border: #e2e6e2; box-shadow: none; }
  .bf-code-display-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 40px; padding: 0.4rem 0.8rem; border-bottom: 1px solid var(--code-border); background: var(--code-surface); font-family: var(--bf-font-body, sans-serif); }
  .bf-code-display-meta, .bf-code-display-filename { display: inline-flex; align-items: center; gap: 0.5rem; min-width: 0; }
  .bf-code-display-filename { overflow: hidden; font-size: 0.75rem; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
  .bf-code-display-badge { flex: none; padding: 0.1rem 0.4rem; border: 1px solid var(--code-border); border-radius: 4px; color: var(--code-muted); font-size: 0.66rem; font-weight: 700; text-transform: uppercase; }
  .bf-code-display-copy { display: inline-flex; flex: none; align-items: center; gap: 0.3rem; padding: 0.25rem 0.4rem; border: 0; border-radius: 5px; background: transparent; color: var(--code-muted); cursor: pointer; font: 600 0.72rem var(--bf-font-body, sans-serif); }
  .bf-code-display-copy:hover { background: var(--code-border); color: var(--code-text); }
  .bf-code-display-copy:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
  .bf-code-display-body { overflow: auto; padding: 0.7rem 0; }
  .bf-code-display-line { display: grid; grid-template-columns: auto minmax(0, 1fr); width: max-content; min-width: 100%; border-left: 3px solid transparent; }
  .bf-code-display-line[data-line-numbers='false'] { grid-template-columns: minmax(0, 1fr); }
  .bf-code-display-line--dimmed { background: rgb(255 255 255 / 3%); }
  .bf-code-display-line--add, .bf-code-display-line--green { border-left-color: #4a9b72; background: rgb(74 155 114 / 14%); }
  .bf-code-display-line--remove, .bf-code-display-line--red { border-left-color: #b7656a; background: rgb(183 101 106 / 15%); }
  .bf-code-display-line--yellow { border-left-color: #b89455; background: rgb(184 148 85 / 16%); }
  .bf-code-display-line--blue { border-left-color: #5b8ba9; background: rgb(91 139 169 / 16%); }
  .bf-code-display-line--grey { border-left-color: #929a96; background: rgb(146 154 150 / 16%); }
  .bf-code-display-annotation { display: flex; grid-column: 1 / -1; align-items: flex-start; gap: 0.45rem; max-width: 100%; margin: 0.3rem 0.7rem; padding: 0.4rem 0.6rem; border: 1px solid var(--code-border); border-radius: 5px; background: var(--code-surface); color: var(--code-text); font: 500 0.75rem/1.45 var(--bf-font-body, sans-serif); white-space: normal; }
  .bf-code-display-gutter { min-width: 3.2rem; padding: 0 0.65rem; border-right: 1px solid var(--code-border); color: var(--code-muted); text-align: right; user-select: none; }
  .bf-code-display-code { display: block; padding: 0 0.85rem; color: inherit; font: inherit; white-space: pre; }
  .bf-code-display--wrap .bf-code-display-body { overflow-x: hidden; }
  .bf-code-display--wrap .bf-code-display-line { box-sizing: border-box; width: 100%; min-width: 0; }
  .bf-code-display--wrap .bf-code-display-code { box-sizing: border-box; min-width: 0; padding-left: calc(0.85rem + var(--bf-code-indent)); text-indent: calc(0ch - var(--bf-code-indent)); overflow-wrap: anywhere; white-space: pre-wrap; tab-size: 2; }
  .bf-code-display :global(.hljs-keyword), .bf-code-display :global(.hljs-selector-tag) { color: #c5a3df; }
  .bf-code-display :global(.hljs-string), .bf-code-display :global(.hljs-attr) { color: #a8d8b1; }
  .bf-code-display :global(.hljs-number), .bf-code-display :global(.hljs-literal) { color: #e4ad7f; }
  .bf-code-display :global(.hljs-comment) { color: #aeb8b1; font-style: italic; }
  .bf-code-display :global(.hljs-title), .bf-code-display :global(.hljs-function) { color: #a5c8e6; }
  .bf-code-display--light :global(.hljs-keyword), .bf-code-display--minimal :global(.hljs-keyword) { color:#536158; }
  .bf-code-display--light :global(.hljs-string), .bf-code-display--minimal :global(.hljs-string), .bf-code-display--light :global(.hljs-attr), .bf-code-display--minimal :global(.hljs-attr) { color: #27754d; }
  .bf-code-display--light :global(.hljs-number), .bf-code-display--minimal :global(.hljs-number) { color: #a45f34; }
  .bf-code-display--light :global(.hljs-comment), .bf-code-display--minimal :global(.hljs-comment) { color: #69756e; }
  .bf-code-display--light :global(.hljs-title), .bf-code-display--minimal :global(.hljs-title) { color: #386987; }
</style>
