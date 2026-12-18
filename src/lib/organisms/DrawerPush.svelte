<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "../atoms/Icon.svelte";

  let {
    open = $bindable(false), title, description, content, children, footer,
    width = "420px", side = "right", onClose, class: className = "",
  }: {
    open?: boolean;
    title?: string;
    description?: string;
    content?: Snippet;
    children?: Snippet;
    footer?: Snippet;
    width?: string;
    side?: "left" | "right";
    onClose?: () => void;
    class?: string;
  } = $props();

  function close() {
    if (!open) return;
    open = false;
    onClose?.();
  }
</script>

<div class={`bf-drawer-push ${className}`} class:bf-drawer-push--open={open} data-side={side} style={`--bf-drawer-width:${width}`}>
  <div class="bf-drawer-push__page">{@render children?.()}</div>
  <aside class="bf-drawer-push__panel" aria-label={title ?? "Details"} aria-hidden={!open} inert={!open}>
    <header class="bf-drawer-push__header">
      <div>{#if title}<h2>{title}</h2>{/if}{#if description}<p>{description}</p>{/if}</div>
      <button type="button" aria-label="Close panel" onclick={close}><Icon name="Close" size="sm" /></button>
    </header>
    <div class="bf-drawer-push__body">{@render content?.()}</div>
    {#if footer}<footer class="bf-drawer-push__footer">{@render footer()}</footer>{/if}
  </aside>
</div>
