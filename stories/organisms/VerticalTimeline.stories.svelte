<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import VerticalTimeline from "../../src/lib/organisms/VerticalTimeline.svelte";

  const { Story } = defineMeta({
    title: "Organisms/VerticalTimeline",
    component: VerticalTimeline,
  });
</script>

<script lang="ts">
</script>

<Story
  name="Project history"
  args={{
    items: [
      {
        id: "1",
        title: "Kickoff",
        date: "Jan 4",
        description: "Team aligned on scope",
        status: "complete",
      },
      { id: "2", title: "Design review", date: "Jan 12", status: "current" },
      { id: "3", title: "Launch", date: "Feb 1" },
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
