<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import HorizontalTimeline from "../../src/lib/organisms/HorizontalTimeline.svelte";

  const { Story } = defineMeta({
    title: "Organisms/HorizontalTimeline",
    component: HorizontalTimeline,
  });
</script>

<script lang="ts">
</script>

<Story
  name="Milestones"
  args={{
    items: [
      { id: "1", title: "Discover", date: "Jan 4", status: "complete" },
      { id: "2", title: "Design", date: "Jan 12", status: "current" },
      { id: "3", title: "Launch", date: "Feb 1", status: "upcoming" },
    ],
  }}
/>

<style>
  .demo {
    max-width: 900px;
    padding: 28px;
    font-family: var(--bf-font-body);
  }
  .demo > button {
    padding: 9px 14px;
    border: 1px solid #cdd5ce;
    border-radius: 7px;
    background: #fff;
    cursor: pointer;
  }
  .demo p {
    color: #68736b;
    font-size: 13px;
  }
</style>
