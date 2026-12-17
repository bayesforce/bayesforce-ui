<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import type { TypographyColor, TypographyFont, TypographySize } from './typographyTypes.js';
  export type TypingElement = 'span' | 'div' | 'p' | 'label';
  let { text, as = 'span', speed = 50, delay = 0, eraseDelay = 1500, eraseSpeed = 30, loop = false, cursor = true, size = 'md', color = 'primary', fontFamily = 'default', onFinished, class: className = '', classNames = {}, ...attributes }: HTMLAttributes<HTMLElement> & { text: string | string[]; as?: TypingElement; speed?: number; delay?: number; eraseDelay?: number; eraseSpeed?: number; loop?: boolean; cursor?: boolean | string; size?: TypographySize; color?: TypographyColor; fontFamily?: TypographyFont; onFinished?: () => void; classNames?: { root?: string; text?: string; cursor?: string } } = $props();
  let displayed = $state('');
  $effect(() => {
    const phrases = (Array.isArray(text) ? text : [text]).filter(Boolean);
    const typeSpeed = Math.max(10, speed);
    const deleteSpeed = Math.max(10, eraseSpeed);
    const firstDelay = Math.max(0, delay);
    const pause = Math.max(0, eraseDelay);
    const repeat = loop;
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;
    let count = 0;
    let deleting = false;
    let finished = false;
    displayed = '';
    if (!phrases.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      displayed = phrases[phrases.length - 1];
      onFinished?.();
      return;
    }
    function tick() {
      const phrase = phrases[index];
      if (!deleting && count < phrase.length) {
        displayed = phrase.slice(0, ++count);
        timer = setTimeout(tick, typeSpeed);
      } else if (!deleting && (repeat || index < phrases.length - 1)) {
        deleting = true;
        timer = setTimeout(tick, pause);
      } else if (deleting && count > 0) {
        displayed = phrase.slice(0, --count);
        timer = setTimeout(tick, deleteSpeed);
      } else if (deleting) {
        deleting = false;
        index = (index + 1) % phrases.length;
        timer = setTimeout(tick, typeSpeed);
      } else if (!finished) {
        finished = true;
        onFinished?.();
      }
    }
    timer = setTimeout(tick, firstDelay);
    return () => clearTimeout(timer);
  });
</script>
<svelte:element this={as} {...attributes} class={`bf-typing bf-typo--${size} bf-typo--${color} bf-typo-font--${fontFamily} ${className} ${classNames.root ?? ''}`}>
  <span class={classNames.text ?? ''}>{displayed}</span>{#if cursor}<span class={`bf-typing-cursor ${classNames.cursor ?? ''}`} aria-hidden="true">{cursor === true ? '|' : cursor}</span>{/if}
</svelte:element>
