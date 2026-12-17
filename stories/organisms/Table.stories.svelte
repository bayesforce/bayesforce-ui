<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Table from "../../src/lib/organisms/Table.svelte";

  const { Story } = defineMeta({ title: "Organisms/Table", component: Table });
</script>

<script lang="ts">
  let rows = [
    { id: "1", name: "Avery", team: "Design", score: 84 },
    { id: "2", name: "Maya", team: "Engineering", score: 92 },
    { id: "3", name: "Jordan", team: "Product", score: 88 },
    { id: "4", name: "Sam", team: "Design", score: 90 },
  ];
  let selected = $state<string[]>([]);
</script>

<Story name="Sortable and selectable" asChild
  ><div class="demo">
    <Table
      data={rows}
      columns={[
        { key: "name", header: "Name", sortable: true },
        { key: "team", header: "Team", sortable: true },
        { key: "score", header: "Score", sortable: true, align: "right" },
      ]}
      selectable
      bind:selected
      paginated
      pageSize={3}
    />
    <p>{selected.length} selected</p>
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
