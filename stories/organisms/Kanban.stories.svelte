<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Kanban from "../../src/lib/organisms/Kanban.svelte";

  const { Story } = defineMeta({
    title: "Organisms/Kanban",
    component: Kanban,
  });
</script>

<script lang="ts">
  let columns = $state([
    {
      id: "todo",
      title: "To do",
      cards: [
        { id: "1", title: "Review concept", tag: "Design" },
        { id: "2", title: "Write brief" },
      ],
    },
    {
      id: "doing",
      title: "In progress",
      cards: [{ id: "3", title: "Build prototype" }],
    },
    { id: "done", title: "Done", cards: [] },
  ]);
</script>

<Story name="Task board" asChild
  ><div class="demo">
    <Kanban bind:columns />
    <p>Drag a card between columns.</p>
  </div></Story
>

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
