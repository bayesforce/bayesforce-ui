<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Toast from "../../src/lib/molecules/Toast.svelte";

  const { Story } = defineMeta({ title: "Molecules/Toast", component: Toast });
</script>

<script lang="ts">
  let notices = $state([
    {
      id: "welcome",
      title: "Ready to work",
      description: "Notifications appear here.",
      variant: "info" as const,
    },
  ]);
</script>

<Story name="Notifications" asChild
  ><div class="demo">
    <button
      type="button"
      onclick={() =>
        (notices = [
          ...notices,
          {
            id: String(Date.now()),
            title: "Changes saved",
            description: "Your workspace is up to date.",
            variant: "success",
            duration: 4000,
          },
        ])}>Show toast</button
    ><Toast bind:items={notices} />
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
