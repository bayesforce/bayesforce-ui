<script lang="ts">
  import Icon from '../atoms/Icon.svelte';

  export type VideoCaption = { src: string; label: string; language: string; default?: boolean };

  let {
    src,
    poster,
    captions = [],
    title,
    subtitle,
    autoplay = false,
    loop = false,
    muted = false,
    aspectRatio = '16:9',
    seekTo,
    onPlaybackTimeChange,
    onPlaybackEnded,
    class: className = ''
  }: {
    src: string;
    poster?: string;
    captions?: VideoCaption[];
    title?: string;
    subtitle?: string;
    autoplay?: boolean;
    loop?: boolean;
    muted?: boolean;
    aspectRatio?: '16:9' | '4:3' | '21:9' | 'auto';
    seekTo?: number;
    onPlaybackTimeChange?: (currentTime: number, duration: number) => void;
    onPlaybackEnded?: () => void;
    class?: string;
  } = $props();

  let root: HTMLDivElement;
  let video: HTMLVideoElement;
  let seekbar: HTMLInputElement;
  let playing = $state(false);
  let currentTime = $state(0);
  let duration = $state(0);
  let buffered = $state(0);
  let volume = $state(1);
  let lastVolume = $state(1);
  let isMuted = $state(false);
  let playbackRate = $state(1);
  let isFullscreen = $state(false);
  let isPip = $state(false);
  let captionsEnabled = $state(false);
  let controlsVisible = $state(true);
  let settingsOpen = $state(false);
  let shortcutsOpen = $state(false);
  let loading = $state(false);
  let error = $state('');
  let hoverPercent = $state<number | null>(null);
  let hideTimer: ReturnType<typeof setTimeout> | undefined;
  let lastExternalSeek: number | undefined;
  let canPip = $state(false);

  $effect(() => {
    canPip = typeof document !== 'undefined' && 'pictureInPictureEnabled' in document && document.pictureInPictureEnabled;
  });
  $effect(() => {
    if (!video) return;
    video.muted = muted;
    isMuted = muted;
  });
  $effect(() => {
    if (!video || typeof seekTo !== 'number' || !Number.isFinite(seekTo) || seekTo === lastExternalSeek) return;
    lastExternalSeek = seekTo;
    seek(Math.max(0, Math.min(seekTo, Number.isFinite(video.duration) ? video.duration : seekTo)));
  });
  $effect(() => {
    if (!root) return;
    const fullscreen = () => isFullscreen = document.fullscreenElement === root;
    const pipIn = () => isPip = true;
    const pipOut = () => isPip = false;
    document.addEventListener('fullscreenchange', fullscreen);
    video?.addEventListener('enterpictureinpicture', pipIn);
    video?.addEventListener('leavepictureinpicture', pipOut);
    return () => {
      document.removeEventListener('fullscreenchange', fullscreen);
      video?.removeEventListener('enterpictureinpicture', pipIn);
      video?.removeEventListener('leavepictureinpicture', pipOut);
      clearTimeout(hideTimer);
    };
  });

  function reveal() {
    controlsVisible = true;
    clearTimeout(hideTimer);
    if (playing && !settingsOpen && !shortcutsOpen) hideTimer = setTimeout(() => controlsVisible = false, 3200);
  }
  async function togglePlay() {
    if (!video) return;
    if (video.paused) {
      try { await video.play(); error = ''; } catch { error = 'Playback could not start.'; }
    } else video.pause();
    reveal();
  }
  function seek(next: number) {
    if (!video || !Number.isFinite(next)) return;
    video.currentTime = Math.max(0, Math.min(next, duration || next));
    currentTime = video.currentTime;
    onPlaybackTimeChange?.(currentTime, duration);
    reveal();
  }
  function changeVolume(next: number) {
    if (!video) return;
    volume = Math.max(0, Math.min(next, 1));
    video.volume = volume;
    if (volume > 0) lastVolume = volume;
    video.muted = volume === 0;
    isMuted = video.muted;
  }
  function toggleMute() {
    if (!video) return;
    if (video.muted || video.volume === 0) changeVolume(lastVolume || 1);
    else { lastVolume = video.volume; video.muted = true; isMuted = true; }
  }
  function setSpeed(rate: number) { if (video) video.playbackRate = rate; playbackRate = rate; settingsOpen = false; reveal(); }
  async function toggleFullscreen() {
    if (!root) return;
    try {
      if (document.fullscreenElement === root) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch { /* Browser policy may disallow fullscreen in an embed. */ }
  }
  async function togglePip() {
    if (!video || !canPip) return;
    try {
      if (document.pictureInPictureElement === video) await document.exitPictureInPicture();
      else await video.requestPictureInPicture();
    } catch { /* Browser policy may disallow picture in picture. */ }
  }
  function setCaptions(enabled: boolean) {
    captionsEnabled = enabled;
    for (const [index, track] of Array.from(video?.textTracks ?? []).entries()) track.mode = enabled && index === 0 ? 'showing' : 'disabled';
  }
  function updateTime() {
    if (!video) return;
    currentTime = video.currentTime;
    onPlaybackTimeChange?.(currentTime, duration);
    const ranges = video.buffered;
    buffered = ranges.length ? ranges.end(ranges.length - 1) : 0;
  }
  function formatTime(seconds: number) {
    if (!Number.isFinite(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const prefix = minutes >= 60 ? `${Math.floor(minutes / 60)}:` : '';
    return `${prefix}${prefix ? String(minutes % 60).padStart(2, '0') : minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  }
  function keyboard(event: KeyboardEvent) {
    if (!root?.contains(document.activeElement)) return;
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLButtonElement || event.target instanceof HTMLSelectElement) return;
    if (shortcutsOpen && event.key === 'Escape') { shortcutsOpen = false; return; }
    if (event.key === ' ' || event.key.toLowerCase() === 'k') { event.preventDefault(); void togglePlay(); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); seek(currentTime - 5); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); seek(currentTime + 5); }
    else if (event.key.toLowerCase() === 'm') { event.preventDefault(); toggleMute(); }
    else if (event.key.toLowerCase() === 'f') { event.preventDefault(); void toggleFullscreen(); }
    else if (event.key.toLowerCase() === 'c' && captions.length) { event.preventDefault(); setCaptions(!captionsEnabled); }
    else if (event.key === '?') { event.preventDefault(); shortcutsOpen = !shortcutsOpen; reveal(); }
    else if (/^[0-9]$/.test(event.key) && duration) { event.preventDefault(); seek(duration * Number(event.key) / 10); }
  }
  function hoverSeek(event: MouseEvent) {
    if (!seekbar) return;
    const bounds = seekbar.getBoundingClientRect();
    hoverPercent = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  }
</script>

<svelte:window onkeydown={keyboard} />
<div bind:this={root} class={`bf-video-player bf-video-player--${aspectRatio.replace(':', '-')} ${className}`} role="region" aria-label={title ? `Video player: ${title}` : 'Video player'}>
  <!-- svelte-ignore a11y_media_has_caption: caption tracks are provided by the consumer when available. -->
  <video bind:this={video} {src} {poster} {autoplay} {loop} playsinline preload="metadata" tabindex="0" aria-label={title ?? 'Video'} onplay={() => { playing = true; loading = false; reveal(); }} onpause={() => { playing = false; controlsVisible = true; clearTimeout(hideTimer); }} onwaiting={() => loading = true} oncanplay={() => loading = false} onloadedmetadata={() => { duration = Number.isFinite(video.duration) ? video.duration : 0; updateTime(); }} ontimeupdate={updateTime} onprogress={updateTime} onended={() => { playing = false; controlsVisible = true; onPlaybackEnded?.(); }} onvolumechange={() => { isMuted = video.muted; volume = video.volume; }} onerror={() => error = 'Video could not be loaded.'} onpointermove={reveal} onclick={() => { video.focus(); void togglePlay(); }}>
    {#each captions as caption (caption.src)}<track kind="captions" src={caption.src} srclang={caption.language} label={caption.label} default={caption.default} />{/each}
  </video>
  {#if title}<header class:bf-video-player__hidden={!controlsVisible}><strong>{title}</strong>{#if subtitle}<span>{subtitle}</span>{/if}</header>{/if}
  {#if loading}<div class="bf-video-player__loading" role="status" aria-label="Buffering"><span></span></div>{/if}
  {#if error}<div class="bf-video-player__error" role="alert">{error}</div>{/if}
  {#if !playing && !error}<button type="button" class="bf-video-player__center" aria-label="Play video" onclick={() => void togglePlay()}><Icon name="Play" size="lg" /></button>{/if}
  <div class="bf-video-player__chrome" class:bf-video-player__hidden={!controlsVisible}>
    <div class="bf-video-player__seek">
      <span class="bf-video-player__buffer" style:width={`${duration ? buffered / duration * 100 : 0}%`}></span>
      <input bind:this={seekbar} type="range" min="0" max={duration || 1} step="0.1" value={currentTime} aria-label="Seek video" onmousemove={hoverSeek} onmouseleave={() => hoverPercent = null} oninput={(event) => seek(Number(event.currentTarget.value))} />
      {#if hoverPercent !== null}<span class="bf-video-player__hover" style:left={`${hoverPercent * 100}%`}>{formatTime(hoverPercent * duration)}</span>{/if}
    </div>
    <div class="bf-video-player__controls">
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} onclick={() => void togglePlay()}><Icon name={playing ? 'Pause' : 'Play'} size="sm" /></button>
      <button type="button" aria-label="Back 5 seconds" onclick={() => seek(currentTime - 5)}><Icon name="ArrowLeft" size="sm" /></button>
      <button type="button" aria-label="Forward 5 seconds" onclick={() => seek(currentTime + 5)}><Icon name="ArrowRight" size="sm" /></button>
      <span class="bf-video-player__time">{formatTime(currentTime)} <span>/</span> {formatTime(duration)}</span>
      <div class="bf-video-player__spacer"></div>
      <button type="button" aria-label={isMuted ? 'Unmute' : 'Mute'} onclick={toggleMute}><Icon name={isMuted || volume === 0 ? 'VolumeMute' : 'VolumeHigh'} size="sm" /></button>
      <input class="bf-video-player__volume" type="range" min="0" max="1" step="0.05" value={isMuted ? 0 : volume} aria-label="Volume" oninput={(event) => changeVolume(Number(event.currentTarget.value))} />
      {#if captions.length}<button type="button" class:bf-video-player__active={captionsEnabled} aria-label={captionsEnabled ? 'CC captions on; turn off' : 'CC captions off; turn on'} aria-pressed={captionsEnabled} onclick={() => setCaptions(!captionsEnabled)}>CC</button>{/if}
      <div class="bf-video-player__settings"><button type="button" aria-label="Playback settings" aria-expanded={settingsOpen} onclick={() => { settingsOpen = !settingsOpen; reveal(); }}><Icon name="Settings" size="sm" /></button>{#if settingsOpen}<div class="bf-video-player__menu" role="group" aria-label="Playback speed">{#each [0.5, 0.75, 1, 1.25, 1.5, 2] as rate}<button type="button" aria-pressed={playbackRate === rate} onclick={() => setSpeed(rate)}>{rate === 1 ? 'Normal' : `${rate}×`}</button>{/each}</div>{/if}</div>
      {#if canPip}<button type="button" aria-label={isPip ? 'Exit picture in picture' : 'Picture in picture'} onclick={() => void togglePip()}><Icon name="ScreenShare" size="sm" /></button>{/if}
      <button type="button" aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'} onclick={() => void toggleFullscreen()}><Icon name="Maximize" size="sm" /></button>
      <button type="button" aria-label="Keyboard shortcuts" onclick={() => { shortcutsOpen = !shortcutsOpen; reveal(); }}><Icon name="HelpCircle" size="sm" /></button>
    </div>
  </div>
  {#if shortcutsOpen}<div class="bf-video-player__shortcuts" role="dialog" aria-label="Video keyboard shortcuts"><div><strong>Keyboard shortcuts</strong><button type="button" aria-label="Close shortcuts" onclick={() => shortcutsOpen = false}><Icon name="Close" size="sm" /></button></div><dl><dt>Space / K</dt><dd>Play or pause</dd><dt>← / →</dt><dd>Seek 5 seconds</dd><dt>M</dt><dd>Mute</dd><dt>F</dt><dd>Fullscreen</dd><dt>C</dt><dd>Captions</dd><dt>0–9</dt><dd>Jump to percentage</dd><dt>?</dt><dd>Shortcuts</dd></dl></div>{/if}
</div>
