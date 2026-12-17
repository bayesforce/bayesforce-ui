<script lang="ts">
  export type VerticalTimelineItem = {
    id: string;
    title: string;
    description?: string;
    date?: string;
    status?: "complete" | "current" | "upcoming" | "error";
    tag?: string;
  };
  let {
    items = [],
    class: className = "",
  }: { items?: VerticalTimelineItem[]; class?: string } = $props();
</script>

<ol class={`bf-vertical-timeline ${className}`}>
  {#each items as item (item.id)}<li
      class={`bf-vertical-timeline__item bf-vertical-timeline__item--${item.status ?? "upcoming"}`}
    >
      <span class="bf-vertical-timeline__marker"></span>
      <div>
        <div class="bf-vertical-timeline__head">
          <strong>{item.title}</strong>{#if item.date}<time>{item.date}</time
            >{/if}
        </div>
        {#if item.description}<p>{item.description}</p>{/if}{#if item.tag}<span
            class="bf-activity__tag">{item.tag}</span
          >{/if}
      </div>
    </li>{/each}
</ol>
