<script lang="ts">
  import Icon from '../atoms/Icon.svelte';

  export type TerminalLine = { id: string; text: string; kind?: 'input' | 'output' | 'error'; prompt?: string };

  let {
    lines = $bindable<TerminalLine[]>([]), prompt = '$', title = 'bash', welcomeMessage,
    onSubmit, readOnly = false, isProcessing = false,
    variant = 'dark', minHeight = '300px', maxHeight,
    class: className = ''
  }: {
    lines?: TerminalLine[]; prompt?: string; title?: string; welcomeMessage?: string;
    onSubmit?: (command: string) => void | Promise<void>;
    readOnly?: boolean; isProcessing?: boolean;
    variant?: 'dark' | 'light' | 'minimal'; minHeight?: string; maxHeight?: string; class?: string;
  } = $props();

  let commandId = $props.id();
  let command = $state('');
  let history = $state<string[]>([]);
  let cursor = $state(0);
  let draft = $state('');
  let busy = $state(false);
  let resumeFocus = $state(false);
  let viewport = $state<HTMLElement>();
  let input = $state<HTMLInputElement>();

  // The prompt can reappear after either the handler or an external processing
  // state finishes. Restore focus only after the input has been rendered again.
  $effect(() => {
    if (!resumeFocus || busy || isProcessing || readOnly) return;
    requestAnimationFrame(() => {
      input?.focus();
      resumeFocus = false;
    });
  });

  // Full Bash prompts get separate identity, directory, and prompt colors.
  // Short custom prompts such as "$" remain a single accessible text label.
  function promptParts(value: string) {
    const match = /^([^:]+:)(.*?)([#$])$/.exec(value);
    return match ? { identity: match[1], directory: match[2], symbol: match[3] } : undefined;
  }

  function scrollToLatest() {
    requestAnimationFrame(() => { if (viewport) viewport.scrollTop = viewport.scrollHeight; });
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    const text = command.trim();
    if (!text || busy || isProcessing) return;

    lines = [...lines, { id: crypto.randomUUID(), text, prompt, kind: 'input' }];
    history = [...history, text];
    cursor = history.length;
    draft = '';
    command = '';
    busy = true;
    resumeFocus = true;
    scrollToLatest();

    try { await onSubmit?.(text); }
    catch (error) {
      lines = [...lines, { id: crypto.randomUUID(), text: error instanceof Error ? error.message : 'Command failed', kind: 'error' }];
    }
    finally {
      busy = false;
      scrollToLatest();
    }
  }

  function keys(event: KeyboardEvent) {
    if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault();
      if (cursor === history.length) draft = command;
      cursor = Math.max(0, cursor - 1);
      command = history[cursor];
    } else if (event.key === 'ArrowDown' && history.length && cursor < history.length) {
      event.preventDefault();
      cursor = Math.min(history.length, cursor + 1);
      command = cursor === history.length ? draft : history[cursor];
    } else if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
      event.preventDefault();
      lines = [];
    }
  }

  function focusInput(event: PointerEvent) {
    if (readOnly || busy || isProcessing || window.getSelection()?.toString()) return;
    if ((event.target as HTMLElement).closest('button, input')) return;
    input?.focus();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.map((line) => `${line.kind === 'input' ? `${line.prompt ?? prompt} ` : ''}${line.text}`).join('\n'));
    } catch { /* Clipboard access can be unavailable in embedded previews. */ }
  }
</script>

{#snippet shellPrompt(value: string)}
  {@const parts = promptParts(value)}
  <span class="bf-terminal__prompt">{#if parts}<span class="bf-terminal__identity">{parts.identity}</span><span class="bf-terminal__directory">{parts.directory}</span><span class="bf-terminal__symbol">{parts.symbol}</span>{:else}{value}{/if}</span>
{/snippet}

<div class={`bf-terminal bf-terminal--${variant} ${className}`} style={`--bf-terminal-min-height:${minHeight};${maxHeight ? `--bf-terminal-max-height:${maxHeight}` : ''}`}>
  <header class="bf-terminal__chrome">
    <div class="bf-terminal__lights" aria-hidden="true"><span></span><span></span><span></span></div>
    <span class="bf-terminal__title"><Icon name="Terminal" size="sm" />{title}</span>
    <span class="bf-terminal__spacer"></span>
    <button type="button" aria-label="Copy terminal output" title="Copy output" onclick={() => void copy()}><Icon name="Copy" size="sm" /></button>
    <button type="button" aria-label="Clear terminal" title="Clear terminal" onclick={() => lines = []}><Icon name="Delete" size="sm" /></button>
  </header>

  <div bind:this={viewport} class="bf-terminal__viewport" role="region" aria-label="Terminal session" onpointerup={focusInput}>
    <div class="bf-terminal__log" role="log" aria-live="polite" aria-label="Terminal output">
      {#if welcomeMessage}<p class="bf-terminal__welcome">{welcomeMessage}</p>{/if}
      {#each lines as line (line.id)}
        <div class={`bf-terminal__line bf-terminal__line--${line.kind ?? 'output'}`}>
          {#if line.kind === 'input'}{@render shellPrompt(line.prompt ?? prompt)}{/if}
          <span class="bf-terminal__line-text">{line.text}</span>
        </div>
      {/each}
    </div>

    {#if !readOnly && !busy && !isProcessing}
      <form class="bf-terminal__active-line" onsubmit={submit}>
        <label for={commandId}>{@render shellPrompt(prompt)}</label>
        <input id={commandId} bind:this={input} bind:value={command} onkeydown={keys} oninput={(event) => { cursor = history.length; draft = event.currentTarget.value; }} aria-label="Terminal command" autocomplete="off" autocapitalize="off" spellcheck="false" />
      </form>
    {/if}
  </div>
</div>
