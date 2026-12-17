<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ChatMessage from '../../src/lib/molecules/ChatMessage.svelte';
  import Avatar from '../../src/lib/atoms/Avatar.svelte';
  import Badge from '../../src/lib/atoms/Badge.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';

  type Message = {
    id: string; content: string; timestamp: string; isOwn?: boolean;
    user?: { name: string; role?: string; avatar?: string };
    imageAttachment?: string; imageAlt?: string;
  };

  const sarah = { name: 'Sarah Chen', role: 'Product designer', avatar: '/brand/chat/sarah.jpg' };
  const marcus = { name: 'Marcus Vance', role: 'Product lead', avatar: '/brand/chat/marcus.jpg' };
  const initialMessages: Message[] = [
    { id: 'm1', user: sarah, content: 'The new dashboard direction is ready. I tightened the hierarchy around the key numbers.', timestamp: '10:30 AM' },
    { id: 'm2', user: marcus, isOwn: true, content: 'Looks good. Can you share the latest view?', timestamp: '10:32 AM' },
    { id: 'm3', user: sarah, content: 'Here is the current analytics screen. The response time trend is much easier to read now.', imageAttachment: '/brand/chat/analytics.jpg', imageAlt: 'Analytics dashboard with charts and performance data', timestamp: '10:35 AM' },
    { id: 'm4', user: marcus, isOwn: true, content: 'Perfect. I will use this in the review.', timestamp: '10:38 AM' }
  ];

  const { Story } = defineMeta({
    title: 'Molecules/ChatMessage', component: ChatMessage,
    argTypes: {
      content: { control: 'text' }, timestamp: { control: 'text' },
      isOwn: { control: 'boolean' }, showAvatar: { control: 'boolean' },
      showUserName: { control: 'boolean' }, selected: { control: 'boolean' },
      imageAttachment: { control: 'text' }
    }
  });
</script>

<script lang="ts">
  let messages = $state<Message[]>([...initialMessages]);
  let selectedIds = $state<Set<string>>(new Set(['m3']));
  let draft = $state('');
  let notice = $state('');
  let nextId = 5;

  function toggle(id: string) {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id); else next.add(id);
    selectedIds = next;
  }

  function copySelected() {
    const text = messages.filter((message) => selectedIds.has(message.id)).map((message) => message.content).join('\n');
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => notice = 'Copied selected messages').catch(() => notice = 'Copy is unavailable in this browser');
  }

  function deleteSelected() {
    messages = messages.filter((message) => !selectedIds.has(message.id));
    selectedIds = new Set();
    notice = 'Selected messages deleted';
  }

  function send(event: SubmitEvent) {
    event.preventDefault();
    const content = draft.trim();
    if (!content) return;
    messages = [...messages, { id: `m${nextId++}`, user: marcus, isOwn: true, content, timestamp: new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date()) }];
    draft = '';
    notice = 'Message sent';
  }
</script>

<Story name="Playground" args={{ content: 'Here is the updated dashboard.', user: sarah, timestamp: '10:35 AM', showAvatar: true, showUserName: true, selected: false }} />

<Story name="Full chat and selection action bar" asChild>
  <div class="chat">
    <header class="chat-header">
      <Avatar name={sarah.name} src={sarah.avatar} size="md" status="online" />
      <div class="chat-header-copy"><strong>Design review</strong><span>Sarah Chen and Marcus Vance</span></div>
      <Badge color="success" dot size="sm">Active</Badge>
    </header>

    {#if selectedIds.size}
      <div class="selection-bar" role="toolbar" aria-label="Selected message actions">
        <span class="selection-count">{selectedIds.size} selected</span>
        <div class="selection-actions">
          <Button variant="text" size="sm" leftIcon="Copy" onclick={copySelected}>Copy</Button>
          <Button variant="text" size="sm" leftIcon="Trash" onclick={deleteSelected}>Delete</Button>
          <Button variant="text" size="sm" onclick={() => selectedIds = new Set()}>Clear</Button>
        </div>
      </div>
    {/if}

    <div class="messages">
      <p class="day">Today</p>
      {#each messages as message (message.id)}
        <ChatMessage
          {...message}
          selected={selectedIds.has(message.id)}
          onToggleSelect={() => toggle(message.id)}
          onReply={() => { draft = `Replying to ${message.user?.name ?? 'message'}: `; notice = 'Reply ready in composer'; }}
          onStar={() => notice = 'Message starred'}
          onPin={() => notice = 'Message pinned'}
          onCopy={() => { navigator.clipboard.writeText(message.content).then(() => notice = 'Message copied').catch(() => notice = 'Copy is unavailable in this browser'); }}
          onDelete={() => { messages = messages.filter((item) => item.id !== message.id); selectedIds = new Set([...selectedIds].filter((id) => id !== message.id)); notice = 'Message deleted'; }}
        />
      {/each}
      {#if !messages.length}<p class="empty">No messages in this conversation.</p>{/if}
    </div>

    <form class="composer" onsubmit={send}>
      <label for="chat-draft" class="visually-hidden">Message</label>
      <input id="chat-draft" type="text" placeholder="Write a message" bind:value={draft} />
      <Button type="submit" size="sm" rightIcon="Send">Send</Button>
    </form>
    <p class="chat-hint">Select a message or double-click it to see its actions.</p>
    <div class="notice" aria-live="polite">{notice}</div>
  </div>
</Story>

<style>
  .chat { display: flex; flex-direction: column; width: min(100%, 760px); height: min(760px, 88vh); margin: 0 auto; overflow: hidden; border: 1px solid #e3e6e3; border-radius: 16px; background: white; box-shadow: 0 12px 38px rgb(32 33 36 / 7%); color: #202124; font-family: var(--bf-font-body, sans-serif); }
  .chat-header { display: flex; align-items: center; gap: 0.8rem; min-height: 72px; padding: 0.8rem 1.2rem; border-bottom: 1px solid #edf0ed; }
  .chat-header-copy { display: flex; flex: 1; flex-direction: column; gap: 0.2rem; min-width: 0; }
  .chat-header-copy strong { font-size: 0.92rem; }
  .chat-header-copy span { overflow: hidden; color: #747a77; font-size: 0.76rem; text-overflow: ellipsis; white-space: nowrap; }
  .selection-bar { display: flex; align-items: center; justify-content: space-between; gap: 0.7rem; padding: 0.45rem 1.1rem; border-bottom: 1px solid #e5eae6; background: #f4f7f4; }
  .selection-count { flex: none; font-size: 0.8rem; font-weight: 700; }
  .selection-actions { display: flex; flex-wrap: wrap; justify-content: end; gap: 0.15rem; }
  .messages { display: flex; flex: 1; flex-direction: column; gap: 1rem; min-height: 0; overflow-y: auto; padding: 1.1rem 1.2rem 1.4rem; background: #fdfdfc; }
  .day { align-self: center; margin: 0 0 0.3rem; color: #8b918d; font-size: 0.72rem; }
  .composer { display: flex; gap: 0.65rem; padding: 0.8rem 1rem; border-top: 1px solid #edf0ed; }
  .composer input { flex: 1; min-width: 0; padding: 0 0.9rem; border: 1px solid #dfe3df; border-radius: 7px; background: white; color: #202124; font: inherit; font-size: 0.85rem; }
  .composer input:focus { border-color: #89938e; outline: 2px solid #e5eae6; }
  .chat-hint { margin: 0; padding: 0 1rem 0.7rem; color: #8b918d; font-size: 0.7rem; }
  .notice { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .empty { margin: auto; color: #747a77; font-size: 0.85rem; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (max-width: 560px) { .chat { height: 78vh; border-radius: 10px; } .chat-header, .messages { padding-inline: 0.8rem; } .selection-bar { align-items: flex-start; flex-direction: column; } }
</style>
