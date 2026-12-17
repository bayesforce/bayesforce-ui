<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import PaginatedList from "../../src/lib/organisms/PaginatedList.svelte";

  const { Story } = defineMeta({
    title: "Organisms/PaginatedList",
    component: PaginatedList,
  });
</script>

<script lang="ts">
  let items = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    label: `Result ${i + 1}`,
  }));
</script>

<Story name="Paged results" asChild
  ><div class="demo">
    <PaginatedList {items} pageSize={4}
      >{#snippet renderItem(item)}<div class="list-row">
          {item.label}
        </div>{/snippet}</PaginatedList
    >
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
