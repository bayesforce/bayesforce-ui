<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  export type TerminalLine = { id: string; text: string; kind?: 'input' | 'output' | 'error'; prompt?: string };
  let {
    lines = $bindable<TerminalLine[]>([]), prompt = '$', welcomeMessage,
    onSubmit, readOnly = false, isProcessing = false,
    variant = 'dark', minHeight = '300px', maxHeight,
    class: className = ''
  }: {
    lines?: TerminalLine[]; prompt?: string; welcomeMessage?: string;
    onSubmit?: (command: string) => void | Promise<void>;
    readOnly?: boolean; isProcessing?: boolean;
    variant?: 'dark' | 'light' | 'minimal'; minHeight?: string; maxHeight?: string; class?: string;
  } = $props();
  let commandId = $props.id();
  let command = $state('');
  let history = $state<string[]>([]);
  let cursor = $state(0);
  let busy = $state(false);
  let log = $state<HTMLElement>();
  let input = $state<HTMLInputElement>();
  async function submit(event: SubmitEvent) {
    event.preventDefault();
    const text = command.trim();
    if (!text || busy || isProcessing) return;
    lines = [...lines, { id: crypto.randomUUID(), text, prompt, kind: 'input' }];
    history = [...history, text]; cursor = history.length; command = '';
    busy = true;
    try { await onSubmit?.(text); }
    catch (error) { lines = [...lines, { id: crypto.randomUUID(), text: error instanceof Error ? error.message : 'Command failed', kind: 'error' }]; }
    finally { busy = false; requestAnimationFrame(() => { if (log) log.scrollTop = log.scrollHeight; input?.focus(); }); }
  }
  function keys(event: KeyboardEvent) {
    if (event.key === 'ArrowUp') { event.preventDefault(); cursor = Math.max(0, cursor - 1); command = history[cursor] ?? ''; }
    if (event.key === 'ArrowDown') { event.preventDefault(); cursor = Math.min(history.length, cursor + 1); command = history[cursor] ?? ''; }
    if (event.key === 'l' && event.ctrlKey) { event.preventDefault(); lines = []; }
  }
  async function copy() { try { await navigator.clipboard.writeText(lines.map((line) => `${line.kind === 'input' ? `${line.prompt ?? prompt} ` : ''}${line.text}`).join('\n')); } catch { /* Clipboard may be unavailable in embeds. */ } }
</script>
<div class={`bf-terminal bf-terminal--${variant} ${className}`} style={`--bf-terminal-min-height:${minHeight};${maxHeight ? `--bf-terminal-max-height:${maxHeight}` : ''}`}>
  <header><div class="bf-terminal__lights" aria-hidden="true"><span></span><span></span><span></span></div><strong>Terminal</strong><span class="bf-terminal__spacer"></span><button type="button" aria-label="Copy terminal output" onclick={() => void copy()}><Icon name="Copy" size="sm" /></button><button type="button" aria-label="Clear terminal" onclick={() => lines = []}><Icon name="Delete" size="sm" /></button></header>
  <div bind:this={log} class="bf-terminal__log" role="log" aria-live="polite">{#if welcomeMessage}<p class="bf-terminal__welcome">{welcomeMessage}</p>{/if}{#each lines as line (line.id)}<div class={`bf-terminal__line bf-terminal__line--${line.kind ?? 'output'}`}>{#if line.kind === 'input'}<span class="bf-terminal__prompt">{line.prompt ?? prompt} </span>{/if}{line.text}</div>{/each}</div>
  {#if !readOnly}<form onsubmit={submit}><label for={commandId}>{prompt}</label><input id={commandId} bind:this={input} bind:value={command} onkeydown={keys} aria-label="Terminal command" autocomplete="off" spellcheck="false" disabled={busy || isProcessing} />{#if busy || isProcessing}<span class="bf-terminal__busy" role="status">Running…</span>{/if}</form>{/if}
</div>
