<script lang="ts">
  import Icon from "../atoms/Icon.svelte";
  import type { IconName } from "../atoms/iconCatalogue.js";
  export type SpotlightAction = {
    id: string;
    title: string;
    description?: string;
    group?: string;
    keywords?: string[];
    icon?: IconName; shortcut?: string; badge?: string;
    onSelect?: () => void;
  };
  let {
    open = $bindable(false),
    actions = [],
    placeholder = "Search commands",
    onClose,
    shortcutListener = true,
    class: className = "",
  }: {
    open?: boolean;
    actions?: SpotlightAction[];
    placeholder?: string;
    onClose?: () => void;
    shortcutListener?: boolean;
    class?: string;
  } = $props();
  let dialog: HTMLDialogElement;
  let input: HTMLInputElement;
  let query = $state("");
  let listId = $props.id();
  let active = $state(0);
  let results = $derived(
    actions.filter((a) =>
      `${a.title} ${a.description ?? ""} ${(a.keywords ?? []).join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    ),
  );
  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      queueMicrotask(() => input?.focus());
    } else if (!open && dialog.open) dialog.close();
  });
  $effect(() => {
    if (!shortcutListener) return;
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open = !open;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });
  function close() {
    if (!open) return;
    open = false;
    query = "";
    active = 0;
    onClose?.();
  }
  function choose(action: SpotlightAction) {
    action.onSelect?.();
    close();
  }
  function keys(event: KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      active = Math.min(active + 1, results.length - 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      active = Math.max(active - 1, 0);
    } else if (event.key === "Enter" && results[active])
      choose(results[active]);
  }
</script>

<dialog
  bind:this={dialog}
  class={`bf-spotlight ${className}`}
  aria-label="Command search"
  onclose={close}
  oncancel={(e) => {
    e.preventDefault();
    close();
  }}
  onclick={(e) => {
    if (e.target === dialog) close();
  }}
>
  <div class="bf-spotlight__surface">
    <label
      ><Icon name="Search" size="sm" /><input
        bind:this={input}
        bind:value={query}
        {placeholder}
        oninput={() => (active = 0)}
        onkeydown={keys}
        aria-label="Search commands"
        aria-controls={listId}
        aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
      /><kbd>Esc</kbd></label
    >
    <div role="listbox" id={listId} aria-label="Commands">
      {#each results as action, index (action.id)}<button
          type="button"
          role="option"
          aria-selected={index === active}
          id={`${listId}-${action.id}`}
          onmouseenter={() => (active = index)}
          onclick={() => choose(action)}
          >{#if action.icon}<span class="bf-spotlight__icon"><Icon name={action.icon} size="sm" /></span>{/if}<span class="bf-spotlight__body"><strong>{action.title}</strong>{#if action.description}<small
              >{action.description}</small
            >{/if}</span>{#if action.badge}<span class="bf-spotlight__badge">{action.badge}</span>{/if}{#if action.shortcut}<kbd>{action.shortcut}</kbd>{/if}{#if action.group}<em>{action.group}</em>{/if}</button
        >{:else}<p class="bf-spotlight__empty">No matching commands</p>{/each}
    </div>
  </div>
</dialog>
