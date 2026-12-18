<script lang="ts">
  import { tick, type Snippet } from "svelte";
  import Icon from "../atoms/Icon.svelte";

  let {
    open = $bindable(false), title, description, content, children, footer,
    width = "420px", side = "right", closeOnEscape = true, closeOnBackdrop = true,
    onClose, class: className = "",
  }: {
    open?: boolean;
    title?: string;
    description?: string;
    content?: Snippet;
    children?: Snippet;
    footer?: Snippet;
    width?: string;
    side?: "left" | "right";
    closeOnEscape?: boolean;
    closeOnBackdrop?: boolean;
    onClose?: () => void;
    class?: string;
  } = $props();

  let root = $state<HTMLElement>();
  let panel = $state<HTMLElement>();
  const id = $props.id();
  const descriptionId = `${id}-description`;

  function close() {
    if (!open) return;
    open = false;
    onClose?.();
  }

  // Focus the open panel, close it with Escape, and return focus to its trigger.
  $effect(() => {
    if (!open || !root || !panel) return;
    const opener = document.activeElement;
    void tick().then(() => {
      if (open) panel?.querySelector<HTMLElement>('.bf-drawer-push__header button')?.focus({ preventScroll: true });
    });
    const keydown = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === 'Escape' && !event.defaultPrevented && root?.contains(event.target as Node)) {
        event.preventDefault();
        close();
      }
    };
    document.addEventListener('keydown', keydown);
    return () => {
      document.removeEventListener('keydown', keydown);
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  });
</script>

<div bind:this={root} class={`bf-drawer-push ${className}`} class:bf-drawer-push--open={open} data-side={side} style={`--bf-drawer-width:${width}`}>
  <div class="bf-drawer-push__page">{@render children?.()}</div>
  {#if open}
    {#if closeOnBackdrop}<button type="button" class="bf-drawer-push__scrim" tabindex="-1" aria-label="Close panel" onclick={close}></button>
    {:else}<div class="bf-drawer-push__scrim" aria-hidden="true"></div>{/if}
  {/if}
  <aside bind:this={panel} class="bf-drawer-push__panel" aria-labelledby={title ? id : undefined} aria-label={title ? undefined : 'Panel'} aria-describedby={description ? descriptionId : undefined} aria-hidden={!open} inert={!open}>
    <header class="bf-drawer-push__header">
      <div>{#if title}<h2 {id}>{title}</h2>{/if}{#if description}<p id={descriptionId}>{description}</p>{/if}</div>
      <button type="button" aria-label="Close panel" onclick={close}><Icon name="Close" size="sm" /></button>
    </header>
    <div class="bf-drawer-push__body">{@render content?.()}</div>
    {#if footer}<footer class="bf-drawer-push__footer">{@render footer()}</footer>{/if}
  </aside>
</div>
