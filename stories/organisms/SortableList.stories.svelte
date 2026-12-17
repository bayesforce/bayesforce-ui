<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import SortableList from "../../src/lib/organisms/SortableList.svelte";

  const { Story } = defineMeta({
    title: "Organisms/SortableList",
    component: SortableList,
  });
</script>

<script lang="ts">
  let items = $state([
    { id: "1", label: "Research", description: "Gather requirements" },
    { id: "2", label: "Design", description: "Explore directions" },
    { id: "3", label: "Build", description: "Implement the result" },
  ]);
</script>

<Story name="Reorder tasks" asChild
  ><div class="demo">
    <SortableList bind:items />
    <p>Drag a row or use its arrow buttons.</p>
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
