<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import DrawerPush from "../../src/lib/organisms/DrawerPush.svelte";

  const { Story } = defineMeta({
    title: "Organisms/DrawerPush",
    component: DrawerPush,
  });
</script>

<script lang="ts">
  let open = $state(false);
</script>

<Story name="Push layout" asChild
  ><div class="demo">
    <DrawerPush bind:open title="Filters"
      >{#snippet children()}<button type="button" onclick={() => (open = true)}
          >Open filters</button
        >
        <p>
          The page shifts as the drawer opens.
        </p>{/snippet}{#snippet content()}<p>
          Filter controls go here.
        </p>{/snippet}</DrawerPush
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
