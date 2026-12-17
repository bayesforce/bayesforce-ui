<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import ActivityAccordion from "../../src/lib/organisms/ActivityAccordion.svelte";

  const { Story } = defineMeta({
    title: "Organisms/ActivityAccordion",
    component: ActivityAccordion,
  });
</script>

<script lang="ts">
</script>

<Story
  name="Audit activity"
  args={{
    items: [
      {
        id: "1",
        actor: { name: "Avery Chen" },
        action: "updated",
        target: "Project Atlas",
        timestamp: "Today, 10:42",
        status: "success",
        details: "Changed the project status to Active.",
      },
      {
        id: "2",
        actor: { name: "Maya Rao" },
        action: "commented on",
        target: "Design review",
        timestamp: "Yesterday",
        status: "info",
        details: "Added feedback to the design review.",
      },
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
