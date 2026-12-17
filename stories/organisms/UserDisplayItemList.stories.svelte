<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import UserDisplayItemList from "../../src/lib/organisms/UserDisplayItemList.svelte";

  const { Story } = defineMeta({
    title: "Organisms/UserDisplayItemList",
    component: UserDisplayItemList,
  });
</script>

<script lang="ts">
  let selected = $state<string[]>([]);
</script>

<Story name="People list" asChild
  ><div class="demo">
    <UserDisplayItemList
      users={[
        { id: "1", name: "Avery Chen", subtitle: "Design", status: "online" },
        { id: "2", name: "Maya Rao", subtitle: "Engineering", status: "away" },
      ]}
      selectable
      bind:selected
    />
    <p>Selected: {selected.join(", ")}</p>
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
