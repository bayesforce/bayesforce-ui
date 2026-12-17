<script lang="ts">
  export type TerminalLine = {
    id: string;
    text: string;
    kind?: "input" | "output" | "error";
  };
  let {
    lines = $bindable<TerminalLine[]>([]),
    prompt = "$",
    onSubmit,
    readOnly = false,
  }: {
    lines?: TerminalLine[];
    prompt?: string;
    onSubmit?: (command: string) => void | Promise<void>;
    readOnly?: boolean;
  } = $props();
  let command = $state("");
  let history = $state<string[]>([]);
  let cursor = $state(0);
  let log: HTMLElement;
  function submit(e: SubmitEvent) {
    e.preventDefault();
    const text = command.trim();
    if (!text) return;
    lines = [
      ...lines,
      { id: crypto.randomUUID(), text: `${prompt} ${text}`, kind: "input" },
    ];
    history = [...history, text];
    cursor = history.length;
    command = "";
    onSubmit?.(text);
    requestAnimationFrame(() => (log.scrollTop = log.scrollHeight));
  }
  function keys(e: KeyboardEvent) {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      cursor = Math.max(0, cursor - 1);
      command = history[cursor] ?? "";
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cursor = Math.min(history.length, cursor + 1);
      command = history[cursor] ?? "";
    }
  }
</script>

<div class="bf-terminal">
  <div bind:this={log} class="bf-terminal__log" role="log" aria-live="polite">
    {#each lines as line (line.id)}<div
        class={`bf-terminal__line bf-terminal__line--${line.kind ?? "output"}`}
      >
        {line.text}
      </div>{/each}
  </div>
  {#if !readOnly}<form onsubmit={submit}>
      <span aria-hidden="true">{prompt}</span><input
        bind:value={command}
        onkeydown={keys}
        aria-label="Terminal command"
        autocomplete="off"
        spellcheck="false"
      />
    </form>{/if}
</div>
