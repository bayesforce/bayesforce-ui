<script lang="ts">
  let {
    value = $bindable(""),
    label = "Rich text editor",
    onChange,
    readOnly = false,
    placeholder = "Write something…",
  }: {
    value?: string;
    label?: string;
    onChange?: (html: string) => void;
    readOnly?: boolean;
    placeholder?: string;
  } = $props();
  let editor: HTMLDivElement;
  $effect(() => {
    if (
      editor &&
      document.activeElement !== editor &&
      editor.innerHTML !== value
    )
      editor.innerHTML = value;
  });
  function change() {
    value = editor.innerHTML;
    onChange?.(value);
  }
  function format(command: string) {
    editor.focus();
    document.execCommand(command);
    change();
  }
</script>

<div class="bf-text-editor">
  <div class="bf-text-editor__toolbar" role="toolbar" aria-label="Formatting">
    {#each [{ command: "bold", label: "Bold", text: "B" }, { command: "italic", label: "Italic", text: "I" }, { command: "insertUnorderedList", label: "Bulleted list", text: "•" }, { command: "insertOrderedList", label: "Numbered list", text: "1." }] as item}<button
        type="button"
        title={item.label}
        aria-label={item.label}
        disabled={readOnly}
        onclick={() => format(item.command)}>{item.text}</button
      >{/each}
  </div>
  <div
    bind:this={editor}
    class="bf-text-editor__content"
    contenteditable={!readOnly}
    role="textbox"
    aria-multiline="true"
    aria-label={label}
    data-placeholder={placeholder}
    oninput={change}
  ></div>
</div>
