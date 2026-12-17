<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Ribbon from "../../src/lib/molecules/Ribbon.svelte";
  const { Story } = defineMeta({
    title: "Molecules/Ribbon",
    component: Ribbon,
  });
</script>

<script lang="ts">
  let last = $state("");
  let tabs = [
    {
      id: "home",
      label: "Home",
      groups: [
        {
          id: "clipboard",
          label: "Clipboard",
          actions: [
            {
              id: "paste",
              label: "Paste",
              icon: "Copy" as const,
              onClick: () => (last = "Paste"),
            },
            { id: "cut", label: "Cut", onClick: () => (last = "Cut") },
          ],
        },
        {
          id: "format",
          label: "Formatting",
          actions: [
            { id: "bold", label: "Bold", onClick: () => (last = "Bold") },
            { id: "italic", label: "Italic", onClick: () => (last = "Italic") },
          ],
        },
      ],
    },
    {
      id: "view",
      label: "View",
      groups: [
        {
          id: "layout",
          label: "Layout",
          actions: [
            { id: "grid", label: "Grid", onClick: () => (last = "Grid") },
            { id: "list", label: "List", onClick: () => (last = "List") },
          ],
        },
      ],
    },
  ];
</script>

<Story name="Tabbed toolbar" asChild
  ><div style="max-width:850px;padding:24px">
    <Ribbon {tabs} />
    <p>Last action: {last || "None"}</p>
  </div></Story
>
