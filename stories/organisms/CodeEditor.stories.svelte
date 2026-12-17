<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import CodeEditor from "../../src/lib/organisms/CodeEditor.svelte";

  const { Story } = defineMeta({
    title: "Organisms/CodeEditor",
    component: CodeEditor,
  });
</script>

<script lang="ts">
  let code = $state("const greet = (name: string) => `Hello, ${name}`;");
</script>

<Story name="Code" asChild
  ><div class="demo">
    <CodeEditor
      bind:value={code}
      language="typescript"
      label="Component source"
    />
    <p>{code.length} characters</p>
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
