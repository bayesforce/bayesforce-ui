<script lang="ts">
  import Drawer from "./Drawer.svelte";
  export type DetailField = {
    label: string;
    value: string | number | null | undefined;
  };
  export type DetailTab = { id: string; label: string; fields: DetailField[] };
  let {
    open = $bindable(false),
    title,
    subtitle,
    fields = [],
    tabs = [],
    width,
    onClose,
  }: {
    open?: boolean;
    title: string;
    subtitle?: string;
    fields?: DetailField[];
    tabs?: DetailTab[];
    width?: string;
    onClose?: () => void;
  } = $props();
  let active = $state("");
  let current = $derived(tabs.find((tab) => tab.id === active) ?? tabs[0]);
</script>

<Drawer bind:open {title} description={subtitle} {width} {onClose}>
  {#snippet children()}
    {#if tabs.length}<div
        class="bf-detail__tabs"
        role="tablist"
        aria-label="Detail sections"
      >
        {#each tabs as tab (tab.id)}<button
            type="button"
            role="tab"
            aria-selected={current?.id === tab.id}
            onclick={() => (active = tab.id)}>{tab.label}</button
          >{/each}
      </div>{/if}
    <dl class="bf-detail__fields">
      {#each current?.fields ?? fields as field}<div>
          <dt>{field.label}</dt>
          <dd>{field.value ?? "—"}</dd>
        </div>{/each}
    </dl>
  {/snippet}
</Drawer>
