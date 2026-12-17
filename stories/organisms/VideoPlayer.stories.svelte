<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import VideoPlayer from "../../src/lib/organisms/VideoPlayer.svelte";

  const { Story } = defineMeta({
    title: "Organisms/VideoPlayer",
    component: VideoPlayer,
  });
</script>

<script lang="ts">
</script>

<Story
  name="Player"
  args={{
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    title: "Flower video",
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
