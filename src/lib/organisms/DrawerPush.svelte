<script lang="ts">
  import type { Snippet } from "svelte";
  import Drawer from "./Drawer.svelte";
  let {
    open = $bindable(false),
    title,
    content,
    children,
    width = "420px",
    side = "right",
    onClose,
  }: {
    open?: boolean;
    title?: string;
    content?: Snippet;
    children?: Snippet;
    width?: string;
    side?: "left" | "right";
    onClose?: () => void;
  } = $props();
</script>

<div
  class="bf-drawer-push"
  class:bf-drawer-push--open={open}
  style={`--bf-drawer-width:${width}`}
  data-side={side}
>
  <div class="bf-drawer-push__page">{@render children?.()}</div>
  <Drawer bind:open {title} {width} {side} {onClose}
    >{#snippet children()}{@render content?.()}{/snippet}</Drawer
  >
</div>
