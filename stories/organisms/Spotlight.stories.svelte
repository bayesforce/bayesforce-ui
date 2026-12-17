<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Spotlight from "../../src/lib/organisms/Spotlight.svelte";

  const { Story } = defineMeta({
    title: "Organisms/Spotlight",
    component: Spotlight,
  });
</script>

<script lang="ts">
  let open = $state(false);
  let chosen = $state("");
</script>

<Story name="Command palette" asChild
  ><div class="demo">
    <button type="button" onclick={() => (open = true)}>Open commands</button>
    <p>Use Ctrl+K or ⌘K.</p>
    <Spotlight
      bind:open
      actions={[
        {
          id: "new",
          title: "Create project",
          group: "Projects",
          onSelect: () => (chosen = "Create project"),
        },
        {
          id: "search",
          title: "Search users",
          group: "People",
          onSelect: () => (chosen = "Search users"),
        },
      ]}
    />{#if chosen}<p>Selected: {chosen}</p>{/if}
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
