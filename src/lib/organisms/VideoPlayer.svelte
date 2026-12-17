<script lang="ts">
  let {
    src,
    poster,
    captions,
    title = "Video",
    autoplay = false,
    loop = false,
    muted = false,
  }: {
    src: string;
    poster?: string;
    captions?: string;
    title?: string;
    autoplay?: boolean;
    loop?: boolean;
    muted?: boolean;
  } = $props();
  let video: HTMLVideoElement;
  let playing = $state(false);
  let progress = $state(0);
  let duration = $state(0);
  let volume = $state(1);
  function toggle() {
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  }
  function seek(e: Event) {
    video.currentTime = Number((e.currentTarget as HTMLInputElement).value);
  }
  function setVolume(e: Event) {
    volume = Number((e.currentTarget as HTMLInputElement).value);
    video.volume = volume;
  }
  function time(n: number) {
    return `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
  }
</script>

<div class="bf-video-player">
  <video
    bind:this={video}
    {src}
    {poster}
    {autoplay}
    {loop}
    {muted}
    aria-label={title}
    onplay={() => (playing = true)}
    onpause={() => (playing = false)}
    ontimeupdate={() => (progress = video.currentTime)}
    onloadedmetadata={() => (duration = video.duration)}
    onclick={toggle}
    >{#if captions}<track
        kind="captions"
        src={captions}
        srclang="en"
        label="English"
      />{/if}</video
  >
  <div class="bf-video-player__controls">
    <button
      type="button"
      aria-label={playing ? "Pause" : "Play"}
      onclick={toggle}>{playing ? "Ⅱ" : "▶"}</button
    ><span>{time(progress)} / {time(duration)}</span><input
      type="range"
      min="0"
      max={duration || 1}
      step="0.1"
      value={progress}
      aria-label="Seek"
      oninput={seek}
    /><input
      type="range"
      min="0"
      max="1"
      step="0.05"
      value={volume}
      aria-label="Volume"
      oninput={setVolume}
    /><button
      type="button"
      aria-label="Fullscreen"
      onclick={() => video.requestFullscreen()}>⛶</button
    >
  </div>
</div>
