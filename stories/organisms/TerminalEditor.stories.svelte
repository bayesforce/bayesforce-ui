<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import TerminalEditor from "../../src/lib/organisms/TerminalEditor.svelte";

  const { Story } = defineMeta({
    title: "Organisms/TerminalEditor",
    component: TerminalEditor,
  });
</script>

<script lang="ts">
  let lines = $state([
    { id: "1", text: "Welcome to the terminal", kind: "output" as const },
  ]);
</script>

<Story name="Interactive terminal" asChild
  ><div class="demo">
    <TerminalEditor
      bind:lines
      onSubmit={(command) =>
        (lines = [
          ...lines,
          {
            id: String(Date.now()),
            text: `Received: ${command}`,
            kind: "output",
          },
        ])}
    />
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
