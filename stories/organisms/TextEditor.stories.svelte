<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import TextEditor from "../../src/lib/organisms/TextEditor.svelte";

  const { Story } = defineMeta({
    title: "Organisms/TextEditor",
    component: TextEditor,
  });
</script>

<script lang="ts">
  let value = $state("<p>Start writing here.</p>");
</script>

<Story name="Rich text" asChild
  ><div class="demo">
    <TextEditor bind:value />
    <p>{value.length} HTML characters</p>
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
