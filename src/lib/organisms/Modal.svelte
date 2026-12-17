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
    closeOnBackdrop = true,
    size = "md",
    class: className = "",
  }: {
    open?: boolean;
    title?: string;
    description?: string;
    children?: Snippet;
    footer?: Snippet;
    onClose?: () => void;
    closeOnBackdrop?: boolean;
    size?: "sm" | "md" | "lg";
    class?: string;
  } = $props();
  let dialog: HTMLDialogElement;
  const id = $props.id();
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
  class={`bf-modal bf-modal--${size} ${className}`}
  aria-labelledby={title ? id : undefined}
  aria-label={title ? undefined : "Dialog"}
  onclose={close}
  oncancel={(e) => {
    e.preventDefault();
    close();
  }}
  onclick={(e) => {
    if (closeOnBackdrop && e.target === dialog) close();
  }}
>
  <div class="bf-modal__surface">
    {#if title || description}<header class="bf-modal__header">
        <div>
          {#if title}<h2 {id}>{title}</h2>{/if}{#if description}<p>
              {description}
            </p>{/if}
        </div>
        <button type="button" aria-label="Close dialog" onclick={close}
          ><Icon name="Close" size="sm" /></button
        >
      </header>{:else}<button
        type="button"
        class="bf-modal__corner"
        aria-label="Close dialog"
        onclick={close}><Icon name="Close" size="sm" /></button
      >{/if}
    <div class="bf-modal__body">{@render children?.()}</div>
    {#if footer}<footer class="bf-modal__footer">
        {@render footer()}
      </footer>{/if}
  </div>
</dialog>
