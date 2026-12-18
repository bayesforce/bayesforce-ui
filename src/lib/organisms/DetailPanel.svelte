<script lang="ts">
  import Drawer from "./Drawer.svelte";
  import Avatar from "../atoms/Avatar.svelte";
  import Badge from "../atoms/Badge.svelte";
  import Icon from "../atoms/Icon.svelte";
  import type { BadgeColor } from "../atoms/types.js";

  export type DetailField = { label: string; value: string | number | null | undefined };
  export type DetailTab = { id: string; label: string; fields: DetailField[] };
  let {
    open = $bindable(false), title, subtitle, fields = [], tabs = [], width,
    avatar, status, statusColor = "success", editLabel = "Edit details", onEdit, onClose, class: className = "",
  }: {
    open?: boolean;
    title: string;
    subtitle?: string;
    fields?: DetailField[];
    tabs?: DetailTab[];
    width?: string;
    avatar?: string;
    status?: string;
    statusColor?: BadgeColor;
    editLabel?: string;
    onEdit?: () => void;
    onClose?: () => void;
    class?: string;
  } = $props();
  let active = $state("");
  let current = $derived(tabs.find((tab) => tab.id === active) ?? tabs[0]);
</script>

{#snippet editFooter()}
  <button type="button" class="bf-detail__edit" onclick={onEdit}><Icon name="Edit" size="sm" />{editLabel}</button>
{/snippet}

<Drawer bind:open title="Details" description="Entity overview" {width} {onClose} footer={onEdit ? editFooter : undefined} class={className}>
  {#snippet children()}
    <section class="bf-detail__identity" aria-label={`${title} profile`}>
      <Avatar name={title} src={avatar} size="xl" />
      <div class="bf-detail__identity-text"><h3>{title}</h3>{#if subtitle}<p>{subtitle}</p>{/if}</div>
      {#if status}<Badge color={statusColor} size="sm" dot>{status}</Badge>{/if}
    </section>
    {#if tabs.length}
      <div class="bf-detail__tabs" role="tablist" aria-label="Detail sections">
        {#each tabs as tab (tab.id)}
          <button type="button" role="tab" aria-selected={current?.id === tab.id} onclick={() => (active = tab.id)}>{tab.label}</button>
        {/each}
      </div>
    {/if}
    <dl class="bf-detail__fields">
      {#each current?.fields ?? fields as field}
        <div><dt>{field.label}</dt><dd>{field.value ?? "—"}</dd></div>
      {/each}
    </dl>
  {/snippet}
</Drawer>
