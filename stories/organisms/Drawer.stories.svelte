<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Drawer from "../../src/lib/organisms/Drawer.svelte";

  const { Story } = defineMeta({
    title: "Organisms/Drawer",
    component: Drawer,
  });
</script>

<script lang="ts">
  let open = $state(false);
</script>

<Story name="Details" asChild
  ><div class="demo">
    <button type="button" onclick={() => (open = true)}>Open drawer</button
    ><Drawer
      bind:open
      title="Project details"
      description="A focused side panel"
      ><p>Project activity and settings can live here.</p></Drawer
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
