<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import LoadingOverlay from "../../src/lib/molecules/LoadingOverlay.svelte";

  const { Story } = defineMeta({
    title: "Molecules/LoadingOverlay",
    component: LoadingOverlay,
  });
</script>

<script lang="ts">
  let loading = $state(true);
</script>

<Story name="Loading content" asChild
  ><div class="demo">
    <button type="button" onclick={() => (loading = !loading)}
      >Toggle loading</button
    ><LoadingOverlay {loading}
      ><p>Workspace activity</p>
      <p>Data becomes available when loading completes.</p></LoadingOverlay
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
