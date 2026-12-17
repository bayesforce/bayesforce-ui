<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Transfer from "../../src/lib/organisms/Transfer.svelte";

  const { Story } = defineMeta({
    title: "Organisms/Transfer",
    component: Transfer,
  });
</script>

<script lang="ts">
  let people = [
    { id: "a", label: "Avery Chen" },
    { id: "m", label: "Maya Rao" },
    { id: "j", label: "Jordan Lee" },
  ];
  let selected = $state(["m"]);
</script>

<Story name="Assign people" asChild
  ><div class="demo">
    <Transfer items={people} bind:value={selected} />
    <p>Selected: {selected.join(", ") || "None"}</p>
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
