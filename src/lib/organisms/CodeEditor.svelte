<script lang="ts">
  import hljs from "highlight.js/lib/core";
  import javascript from "highlight.js/lib/languages/javascript";
  import typescript from "highlight.js/lib/languages/typescript";
  import json from "highlight.js/lib/languages/json";
  import css from "highlight.js/lib/languages/css";
  import xml from "highlight.js/lib/languages/xml";
  hljs.registerLanguage("javascript", javascript);
  hljs.registerLanguage("typescript", typescript);
  hljs.registerLanguage("json", json);
  hljs.registerLanguage("css", css);
  hljs.registerLanguage("html", xml);
  let {
    value = $bindable(""),
    language = "javascript",
    label = "Code",
    readOnly = false,
    onChange,
    minHeight = "240px",
  }: {
    value?: string;
    language?: string;
    label?: string;
    readOnly?: boolean;
    onChange?: (value: string) => void;
    minHeight?: string;
  } = $props();
  let highlighted = $derived.by(() => {
    try {
      return hljs.highlight(value, { language }).value;
    } catch {
      return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
    }
  });
  let mirror: HTMLElement;
  let input: HTMLTextAreaElement;
  function sync() {
    if (mirror && input) {
      mirror.scrollTop = input.scrollTop;
      mirror.scrollLeft = input.scrollLeft;
    }
  }
  function keydown(e: KeyboardEvent) {
    if (e.key !== "Tab" || readOnly) return;
    e.preventDefault();
    const start = input.selectionStart;
    value = `${value.slice(0, start)}  ${value.slice(input.selectionEnd)}`;
    onChange?.(value);
    requestAnimationFrame(() => input.setSelectionRange(start + 2, start + 2));
  }
</script>

<div class="bf-code-editor">
  <header><span>{label}</span><small>{language}</small></header>
  <div class="bf-code-editor__well" style:min-height={minHeight}>
    <pre bind:this={mirror} aria-hidden="true"><code>{@html highlighted}</code
      ></pre>
    <textarea
      bind:this={input}
      bind:value
      aria-label={label}
      spellcheck="false"
      readonly={readOnly}
      oninput={() => onChange?.(value)}
      onscroll={sync}
      onkeydown={keydown}
    ></textarea>
  </div>
</div>
