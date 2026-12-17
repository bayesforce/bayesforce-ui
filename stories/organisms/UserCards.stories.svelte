<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import UserCards from "../../src/lib/organisms/UserCards.svelte";

  const { Story } = defineMeta({
    title: "Organisms/UserCards",
    component: UserCards,
  });
</script>

<script lang="ts">
</script>

<Story
  name="Team directory"
  args={{
    users: [
      {
        id: "1",
        name: "Avery Chen",
        role: "Designer",
        email: "avery@example.com",
        status: "online",
        tags: ["Design", "Research"],
      },
      {
        id: "2",
        name: "Maya Rao",
        role: "Engineer",
        email: "maya@example.com",
        status: "away",
        tags: ["Frontend"],
      },
    ],
  }}
/>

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
