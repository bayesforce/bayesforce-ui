<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import JSONEditor from "../../src/lib/organisms/JSONEditor.svelte";

  const { Story } = defineMeta({
    title: "Organisms/JSONEditor",
    component: JSONEditor,
  });
</script>

<script lang="ts">
  let data = $state<unknown>({ name: "Bayesforce", active: true, count: 3 });
</script>

<Story name="Structured data" asChild
  ><div class="demo">
    <JSONEditor bind:value={data} />
    <p>Current value: {JSON.stringify(data)}</p>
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
