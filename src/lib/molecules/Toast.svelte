<script lang="ts">
  import Icon from "../atoms/Icon.svelte";
  export type ToastItem = {
    id: string;
    title: string;
    description?: string;
    variant?: "info" | "success" | "warning" | "danger";
    duration?: number;
  };
  let {
    items = $bindable<ToastItem[]>([]),
    onDismiss,
    position = "bottom-right",
  }: {
    items?: ToastItem[];
    onDismiss?: (id: string) => void;
    position?: "bottom-right" | "top-right" | "bottom-left";
  } = $props();
  let timers = new Map<string, ReturnType<typeof setTimeout>>();
  function dismiss(id: string) {
    items = items.filter((item) => item.id !== id);
    onDismiss?.(id);
    clearTimeout(timers.get(id));
    timers.delete(id);
  }
  $effect(() => {
    for (const item of items)
      if (item.duration && !timers.has(item.id))
        timers.set(
          item.id,
          setTimeout(() => dismiss(item.id), item.duration),
        );
    for (const id of timers.keys())
      if (!items.some((item) => item.id === id)) {
        clearTimeout(timers.get(id));
        timers.delete(id);
      }
    return () => {
      for (const timer of timers.values()) clearTimeout(timer);
      timers.clear();
    };
  });
</script>

<div
  class={`bf-toasts bf-toasts--${position}`}
  aria-live="polite"
  aria-relevant="additions text"
>
  {#each items as item (item.id)}<div
      class={`bf-toast bf-toast--${item.variant ?? "info"}`}
      role={item.variant === "danger" ? "alert" : "status"}
    >
      <div>
        <strong>{item.title}</strong>{#if item.description}<p>
            {item.description}
          </p>{/if}
      </div>
      <button
        type="button"
        aria-label={`Dismiss ${item.title}`}
        onclick={() => dismiss(item.id)}><Icon name="Close" size="sm" /></button
      >
    </div>{/each}
</div>
