<script lang="ts">
  export type TransferItem = {
    id: string;
    label: string;
    description?: string;
    disabled?: boolean;
  };
  let {
    items = [],
    value = $bindable<string[]>([]),
    onChange,
    sourceTitle = "Available",
    targetTitle = "Selected",
  }: {
    items?: TransferItem[];
    value?: string[];
    onChange?: (value: string[]) => void;
    sourceTitle?: string;
    targetTitle?: string;
  } = $props();
  let sourceQuery = $state("");
  let targetQuery = $state("");
  let marked = $state<string[]>([]);
  let source = $derived(
    items.filter(
      (item) =>
        !value.includes(item.id) &&
        item.label.toLowerCase().includes(sourceQuery.toLowerCase()),
    ),
  );
  let target = $derived(
    items.filter(
      (item) =>
        value.includes(item.id) &&
        item.label.toLowerCase().includes(targetQuery.toLowerCase()),
    ),
  );
  function update(add: boolean) {
    const ids = marked.filter((id) =>
      items.some((x) => x.id === id && !x.disabled),
    );
    value = add
      ? [...new Set([...value, ...ids])]
      : value.filter((id) => !ids.includes(id));
    marked = [];
    onChange?.(value);
  }
  function toggle(id: string) {
    marked = marked.includes(id)
      ? marked.filter((x) => x !== id)
      : [...marked, id];
  }
</script>

<div class="bf-transfer">
  <section>
    <h3>{sourceTitle} <small>{source.length}</small></h3>
    <input
      aria-label={`Search ${sourceTitle}`}
      placeholder="Search"
      bind:value={sourceQuery}
    />
    <div class="bf-transfer__list">
      {#each source as item (item.id)}<label
          ><input
            type="checkbox"
            checked={marked.includes(item.id)}
            disabled={item.disabled}
            onchange={() => toggle(item.id)}
          /><span
            >{item.label}{#if item.description}<small>{item.description}</small
              >{/if}</span
          ></label
        >{:else}<p class="bf-empty">No available items</p>{/each}
    </div>
  </section>
  <div class="bf-transfer__actions">
    <button
      type="button"
      aria-label="Add selected"
      disabled={!marked.some((id) => source.some((x) => x.id === id))}
      onclick={() => update(true)}>→</button
    ><button
      type="button"
      aria-label="Remove selected"
      disabled={!marked.some((id) => target.some((x) => x.id === id))}
      onclick={() => update(false)}>←</button
    >
  </div>
  <section>
    <h3>{targetTitle} <small>{target.length}</small></h3>
    <input
      aria-label={`Search ${targetTitle}`}
      placeholder="Search"
      bind:value={targetQuery}
    />
    <div class="bf-transfer__list">
      {#each target as item (item.id)}<label
          ><input
            type="checkbox"
            checked={marked.includes(item.id)}
            disabled={item.disabled}
            onchange={() => toggle(item.id)}
          /><span
            >{item.label}{#if item.description}<small>{item.description}</small
              >{/if}</span
          ></label
        >{:else}<p class="bf-empty">No selected items</p>{/each}
    </div>
  </section>
</div>
