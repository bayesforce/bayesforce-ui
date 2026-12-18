<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import VideoPlayer from '../../src/lib/organisms/VideoPlayer.svelte';
  const { Story } = defineMeta({ title: 'Organisms/VideoPlayer', component: VideoPlayer });
</script>
<script lang="ts">
  let seekTo = $state(0);
  let position = $state('0:00');
  const source = '/brand/flower.mp4';
</script>
<Story name="Player" asChild>
  <div class="demo">
    <VideoPlayer src={source} poster="/brand/flower-poster.webp" title="Floral detail" subtitle="A close-up film" aspectRatio="16:9" captions={[{ src: '/brand/flower.vtt', label: 'English', language: 'en' }]} {seekTo} onPlaybackTimeChange={(time) => position = `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`} />
    <div class="demo__controls"><span>Playback position {position}</span><button type="button" onclick={() => seekTo = 10}>Jump to 0:10</button><span>Focus the player for keyboard shortcuts.</span></div>
  </div>
</Story>
<Story name="Muted looping clip" args={{ src: source, poster: '/brand/flower-poster.webp', title: 'Floral loop', subtitle: 'Autoplay preview', autoplay: true, muted: true, loop: true, aspectRatio: '21:9' }} />
<style>
  .demo { max-width: 920px; padding: 24px; margin: auto; font-family: var(--bf-font-body); }
  .demo__controls { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-top: 16px; color: var(--bf-slate-gray); font-size: 12px; }
  .demo__controls button { padding: 7px 11px; border: 1px solid var(--bf-border-gray); border-radius: 6px; background: white; cursor: pointer; }
</style>
