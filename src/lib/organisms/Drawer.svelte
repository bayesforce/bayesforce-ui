<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "../atoms/Icon.svelte";
  let {
    open = $bindable(false),
    title,
    description,
    children,
    footer,
    onClose,
    side = "right",
    width = "420px",
    closeOnBackdrop = true,
    closeOnEscape = true,
    class: className = "",
  }: {
    open?: boolean;
    title?: string;
    description?: string;
    children?: Snippet;
    footer?: Snippet;
    onClose?: () => void;
    side?: "left" | "right";
    width?: string;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    class?: string;
  } = $props();
  let dialog: HTMLDialogElement;
  const id = $props.id();
  const descriptionId = `${id}-description`;
  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  });
  function close() {
    if (!open) return;
    open = false;
    onClose?.();
  }
</script>

<dialog
  bind:this={dialog}
  class={`bf-drawer bf-drawer--${side} ${className}`}
  style={`--bf-drawer-width:${width}`}
  aria-labelledby={title ? id : undefined}
  aria-describedby={description ? descriptionId : undefined}
  aria-label={title ? undefined : "Drawer"}
  onclose={close}
  oncancel={(e) => {
    e.preventDefault();
    if (closeOnEscape) close();
  }}
  onclick={(e) => {
    if (closeOnBackdrop && e.target === dialog) close();
  }}
>
  <div class="bf-drawer__surface">
    <header>
      <div>
        {#if title}<h2 {id}>{title}</h2>{/if}{#if description}<p id={descriptionId}>
            {description}
          </p>{/if}
      </div>
      <button type="button" aria-label="Close drawer" onclick={close}
        ><Icon name="Close" size="sm" /></button
      >
    </header>
    <div class="bf-drawer__body">{@render children?.()}</div>
    {#if footer}<footer>{@render footer()}</footer>{/if}
  </div>
</dialog>
