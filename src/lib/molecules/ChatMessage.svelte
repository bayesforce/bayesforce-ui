<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Avatar from '../atoms/Avatar.svelte';
  import Button from '../atoms/Button.svelte';
  import Icon from '../atoms/Icon.svelte';

  export type ChatUser = { name: string; avatar?: string; role?: string };
  type Slots = { root?: string; avatar?: string; content?: string; header?: string; bubble?: string; image?: string; text?: string; timestamp?: string; actions?: string };

  let {
    content,
    children,
    user,
    timestamp,
    isOwn = false,
    showAvatar = true,
    showUserName = true,
    imageAttachment,
    imageAlt = 'Attached photo',
    selected = false,
    onToggleSelect,
    onReply,
    onStar,
    onPin,
    onCopy,
    onDelete,
    actions,
    ondblclick,
    class: className = '',
    classNames = {},
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, 'content'> & {
    content?: string;
    children?: Snippet;
    user?: ChatUser;
    timestamp?: string;
    isOwn?: boolean;
    showAvatar?: boolean;
    showUserName?: boolean;
    imageAttachment?: string;
    imageAlt?: string;
    selected?: boolean;
    onToggleSelect?: () => void;
    onReply?: (event: MouseEvent) => void;
    onStar?: (event: MouseEvent) => void;
    onPin?: (event: MouseEvent) => void;
    onCopy?: (event: MouseEvent) => void;
    onDelete?: (event: MouseEvent) => void;
    actions?: Snippet;
    classNames?: Slots;
  } = $props();

  let hasActions = $derived(Boolean(actions || onReply || onStar || onPin || onCopy || onDelete));
</script>

<div
  {...attributes}
  class={`bf-chat-message ${isOwn ? 'bf-chat-message--own' : ''} ${selected ? 'bf-chat-message--selected' : ''} ${className} ${classNames.root ?? ''}`}
  ondblclick={(event) => { onToggleSelect?.(); ondblclick?.(event); }}
>
  {#if !isOwn && showAvatar && user}
    <span class={`bf-chat-message-avatar ${classNames.avatar ?? ''}`}><Avatar name={user.name} src={user.avatar} size="sm" /></span>
  {/if}

  <div class={`bf-chat-message-content ${classNames.content ?? ''}`}>
    {#if !isOwn && showUserName && user}
      <div class={`bf-chat-message-header ${classNames.header ?? ''}`}>
        <span class="bf-chat-message-author">{user.name}</span>
        {#if user.role}<span class="bf-chat-message-role">· {user.role}</span>{/if}
      </div>
    {/if}

    <div class={`bf-chat-message-bubble ${classNames.bubble ?? ''}`}>
      {#if imageAttachment}
        <img class={`bf-chat-message-image ${classNames.image ?? ''}`} src={imageAttachment} alt={imageAlt} loading="lazy" />
      {/if}
      {#if children || content}
        <div class={`bf-chat-message-text ${classNames.text ?? ''}`}>
          {#if children}{@render children()}{:else}{content}{/if}
        </div>
      {/if}
      {#if timestamp}<time class={`bf-chat-message-time ${classNames.timestamp ?? ''}`}>{timestamp}</time>{/if}
    </div>

    {#if selected && hasActions}
      <div class={`bf-chat-message-actions ${classNames.actions ?? ''}`} role="toolbar" aria-label="Message actions" tabindex="-1" ondblclick={(event) => event.stopPropagation()}>
        {#if actions}{@render actions()}
        {:else}
          {#if onReply}<Button variant="text" size="xs" leftIcon="Undo" aria-label="Reply to message" onclick={onReply} />{/if}
          {#if onStar}<Button variant="text" size="xs" leftIcon="Star" aria-label="Star message" onclick={onStar} />{/if}
          {#if onPin}<Button variant="text" size="xs" leftIcon="Pin" aria-label="Pin message" onclick={onPin} />{/if}
          {#if onCopy}<Button variant="text" size="xs" leftIcon="Copy" aria-label="Copy message" onclick={onCopy} />{/if}
          {#if onDelete}<Button variant="text" size="xs" leftIcon="Trash" aria-label="Delete message" onclick={onDelete} />{/if}
        {/if}
      </div>
    {/if}
  </div>

  {#if onToggleSelect}
    <button class="bf-chat-message-select" type="button" aria-label={selected ? 'Deselect message' : 'Select message'} aria-pressed={selected} onclick={onToggleSelect} ondblclick={(event) => event.stopPropagation()}>
      {#if selected}<Icon name="Check" size={14} />{/if}
    </button>
  {/if}
</div>

<style>
  .bf-chat-message { display: flex; align-items: flex-end; gap: 0.65rem; width: 100%; color: var(--bf-graphite, #202124); font-family: var(--bf-font-body, sans-serif); }
  .bf-chat-message--own { justify-content: flex-end; }
  .bf-chat-message-avatar { flex: none; margin-bottom: 0.3rem; }
  .bf-chat-message-content { display: flex; flex-direction: column; align-items: flex-start; gap: 0.35rem; max-width: min(76%, 480px); min-width: 0; }
  .bf-chat-message--own .bf-chat-message-content { align-items: flex-end; }
  .bf-chat-message-header { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; min-height: 1.5rem; padding-left: 0.35rem; }
  .bf-chat-message-author { font-size: 0.78rem; font-weight: 700; }
  .bf-chat-message-role { color: #747a77; font-size: 0.72rem; font-weight: 450; }
  .bf-chat-message-bubble { min-width: 0; padding: 0.7rem 0.85rem; border: 1px solid #e5e7e5; border-radius: 15px 15px 15px 4px; background: white; box-shadow: 0 1px 3px rgb(32 33 36 / 4%); }
  .bf-chat-message--own .bf-chat-message-bubble { border-color: #dfe3e0; border-radius: 15px 15px 4px 15px; background: #f1f3f1; }
  .bf-chat-message--selected .bf-chat-message-bubble { border-color: #8e9c94; box-shadow: 0 0 0 2px rgb(48 52 56 / 8%); }
  .bf-chat-message-image { display: block; width: min(100%, 360px); max-height: 280px; margin-bottom: 0.6rem; border-radius: 8px; object-fit: cover; }
  .bf-chat-message-text { overflow-wrap: anywhere; font-size: 0.875rem; line-height: 1.55; }
  .bf-chat-message-time { display: block; margin-top: 0.4rem; color: #747a77; font-size: 0.67rem; text-align: right; }
  .bf-chat-message-actions { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 0.15rem; padding: 0.2rem; border: 1px solid #e2e5e2; border-radius: 9px; background: white; box-shadow: 0 4px 14px rgb(32 33 36 / 7%); }
  .bf-chat-message-select { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-bottom: 0.5rem; padding: 0; border: 1px solid #cdd3cf; border-radius: 50%; background: white; color: white; cursor: pointer; opacity: 0; }
  .bf-chat-message:hover .bf-chat-message-select, .bf-chat-message:focus-within .bf-chat-message-select, .bf-chat-message--selected .bf-chat-message-select { opacity: 1; }
  .bf-chat-message--selected .bf-chat-message-select { border-color: #303438; background: #303438; }
  .bf-chat-message-select:focus-visible { outline: 2px solid #303438; outline-offset: 2px; opacity: 1; }
  @media (hover: none) { .bf-chat-message-select { opacity: 1; } }
  @media (max-width: 520px) { .bf-chat-message-content { max-width: min(82%, 480px); } .bf-chat-message-avatar { display: none; } }
</style>
