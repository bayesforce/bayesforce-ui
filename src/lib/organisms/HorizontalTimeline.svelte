<script lang="ts">
  export type HorizontalTimelineItem = {
    id: string;
    title: string;
    description?: string;
    date?: string;
    status?: "complete" | "current" | "upcoming";
  };
  let {
    items = [],
    selected = $bindable(""),
    onSelect,
  }: {
    items?: HorizontalTimelineItem[];
    selected?: string;
    onSelect?: (item: HorizontalTimelineItem) => void;
  } = $props();
  function choose(item: HorizontalTimelineItem) {
    selected = item.id;
    onSelect?.(item);
  }
</script>

<div class="bf-horizontal-timeline" role="list" aria-label="Timeline">
  {#each items as item (item.id)}<div
      role="listitem"
      class={`bf-horizontal-timeline__item bf-horizontal-timeline__item--${item.status ?? "upcoming"}`}
    >
      <button
        type="button"
        aria-current={selected === item.id ? "step" : undefined}
        onclick={() => choose(item)}
        ><span class="bf-horizontal-timeline__marker"></span><strong
          >{item.title}</strong
        >{#if item.date}<small>{item.date}</small
          >{/if}{#if item.description}<span>{item.description}</span
          >{/if}</button
      >
    </div>{/each}
</div>
