<script lang="ts">
  import Avatar from "../atoms/Avatar.svelte";
  export type ActivityItem = {
    id: string;
    actor: { name: string; avatar?: string };
    action: string;
    target?: string;
    timestamp: string;
    status?: "success" | "warning" | "danger" | "info" | "neutral";
    tag?: string;
    details?: string;
  };
  let {
    items = [],
    expandedIds = $bindable<string[]>([]),
    class: className = "",
  }: {
    items?: ActivityItem[];
    expandedIds?: string[];
    class?: string;
  } = $props();
  function toggle(id: string) {
    expandedIds = expandedIds.includes(id)
      ? expandedIds.filter((x) => x !== id)
      : [...expandedIds, id];
  }
</script>

<div class={`bf-activity ${className}`}>
  {#each items as item (item.id)}<section class="bf-activity__item">
      <span
        class={`bf-activity__dot bf-activity__dot--${item.status ?? "neutral"}`}
      ></span>
      <div class="bf-activity__card">
        <div class="bf-activity__top">
          <Avatar name={item.actor.name} src={item.actor.avatar} size="sm" />
          <div>
            <strong>{item.actor.name}</strong>
            {item.action}
            {#if item.target}<b>{item.target}</b>{/if}<small
              >{item.timestamp}</small
            >
          </div>
          {#if item.tag}<span class="bf-activity__tag">{item.tag}</span>{/if}
        </div>
        {#if item.details}<button
            type="button"
            aria-expanded={expandedIds.includes(item.id)}
            onclick={() => toggle(item.id)}
            >{expandedIds.includes(item.id)
              ? "Hide details"
              : "Show details"}</button
          >{#if expandedIds.includes(item.id)}<div class="bf-activity__details">
              {item.details}
            </div>{/if}{/if}
      </div>
    </section>{/each}
</div>
