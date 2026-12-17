<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import DetailPanel from "../../src/lib/organisms/DetailPanel.svelte";

  const { Story } = defineMeta({
    title: "Organisms/DetailPanel",
    component: DetailPanel,
  });
</script>

<script lang="ts">
  let open = $state(false);
</script>

<Story name="User details" asChild
  ><div class="demo">
    <button type="button" onclick={() => (open = true)}>View details</button
    ><DetailPanel
      bind:open
      title="Alex Rivera"
      subtitle="Product designer"
      tabs={[
        {
          id: "profile",
          label: "Profile",
          fields: [
            { label: "Email", value: "alex@example.com" },
            { label: "Team", value: "Design" },
          ],
        },
        {
          id: "activity",
          label: "Activity",
          fields: [{ label: "Last active", value: "Today" }],
        },
      ]}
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
