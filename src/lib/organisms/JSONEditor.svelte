<script lang="ts">
  import CodeEditor from "./CodeEditor.svelte";
  let {
    value = $bindable<unknown>({}),
    onChange,
    readOnly = false,
    label = "JSON",
    mode = "tree",
  }: {
    value?: unknown;
    onChange?: (value: unknown) => void;
    readOnly?: boolean;
    label?: string;
    mode?: "tree" | "raw";
  } = $props();
  let text = $state("");
  let error = $state("");
  let raw = $state(false);
  $effect(() => {
    raw = mode === "raw";
  });
  $effect(() => {
    const next = JSON.stringify(value, null, 2) ?? "null";
    if (next !== text && !error) text = next;
  });
  function update(next: string) {
    text = next;
    try {
      const parsed: unknown = JSON.parse(next);
      error = "";
      value = parsed;
      onChange?.(parsed);
    } catch (e) {
      error = e instanceof Error ? e.message : "Invalid JSON";
    }
  }
  function updateField(key: string, input: string, original: unknown) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return;
    let parsed: unknown = input;
    if (typeof original !== "string") {
      try {
        parsed = JSON.parse(input);
      } catch {
        return;
      }
    }
    const next = { ...value, [key]: parsed };
    value = next;
    onChange?.(next);
  }
</script>

<div class="bf-json-editor">
  <header>
    <strong>{label}</strong><button
      type="button"
      aria-pressed={raw}
      onclick={() => (raw = !raw)}>{raw ? "Tree view" : "Raw JSON"}</button
    >
  </header>
  {#if raw || !value || typeof value !== "object" || Array.isArray(value)}<CodeEditor
      value={text}
      language="json"
      {readOnly}
      {label}
      onChange={update}
    />{:else}<div class="bf-json-editor__fields">
      {#each Object.entries(value) as [key, field] (key)}<label
          ><span>{key}</span><input
            value={typeof field === "string" ? field : JSON.stringify(field)}
            readonly={readOnly}
            oninput={(e) => updateField(key, e.currentTarget.value, field)}
          /></label
        >{/each}
    </div>{/if}{#if error}<p role="alert">{error}</p>{/if}
</div>
