<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Modal from "../../src/lib/organisms/Modal.svelte";

  const { Story } = defineMeta({ title: "Organisms/Modal", component: Modal });
</script>

<script lang="ts">
  let open = $state(false);
</script>

<Story name="Confirmation" asChild
  ><div class="demo">
    <button type="button" onclick={() => (open = true)}>Open modal</button
    ><Modal
      bind:open
      title="Confirm changes"
      description="Review the action before continuing."
      >{#snippet children()}<p>
          Changes will be visible to your team.
        </p>{/snippet}{#snippet footer()}<button
          type="button"
          onclick={() => (open = false)}>Done</button
        >{/snippet}</Modal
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
