<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import Avatar from '../atoms/Avatar.svelte';
  import Badge from '../atoms/Badge.svelte';

  export type KanbanCard = {
    id: string; title: string; description?: string;
    priority?: 'urgent' | 'high' | 'medium' | 'low';
    tag?: string; tags?: string[]; assignees?: { name: string; avatar?: string }[];
    dueDate?: string; progress?: number; subtasks?: { completed: number; total: number };
  };
  export type KanbanColumn = { id: string; title: string; cards: KanbanCard[]; limit?: number; color?: string };
  let {
    columns = $bindable<KanbanColumn[]>([]),
    onColumnsChange, onChange, onCardClick, onCardAction, onCardAdd,
    searchable = true, collapsible = true, allowAdd = true,
    variant = 'classic', class: className = ''
  }: {
    columns?: KanbanColumn[];
    onColumnsChange?: (columns: KanbanColumn[]) => void;
    onChange?: (columns: KanbanColumn[]) => void;
    onCardClick?: (card: KanbanCard) => void;
    onCardAction?: (action: 'edit' | 'duplicate' | 'delete', card: KanbanCard) => void;
    onCardAdd?: (columnId: string, title: string) => void;
    searchable?: boolean; collapsible?: boolean; allowAdd?: boolean;
    variant?: 'classic' | 'minimal'; class?: string;
  } = $props();
  let query = $state('');
  let collapsed = $state<string[]>([]);
  let adding = $state('');
  let draft = $state('');
  let menu = $state('');
  let dragging = $state<{ cardId: string; columnId: string } | null>(null);
  let searchInput = $state<HTMLInputElement>();
  let draftInput = $state<HTMLInputElement>();

  function visible(cards: KanbanCard[]) {
    const term = query.trim().toLowerCase();
    return term ? cards.filter((card) => `${card.title} ${card.description ?? ''} ${card.tags?.join(' ') ?? card.tag ?? ''}`.toLowerCase().includes(term)) : cards;
  }
  function toggleColumn(id: string) { collapsed = collapsed.includes(id) ? collapsed.filter((x) => x !== id) : [...collapsed, id]; }
  function move(to: string, before?: string) {
    if (!dragging) return;
    const from = columns.find((column) => column.id === dragging?.columnId);
    const target = columns.find((column) => column.id === to);
    const card = from?.cards.find((item) => item.id === dragging?.cardId);
    if (!from || !target || !card || before === card.id || (from !== target && target.limit && target.cards.length >= target.limit)) { dragging = null; return; }
    const next = columns.map((column) => ({ ...column, cards: column.cards.filter((item) => item.id !== card.id) }));
    const destination = next.find((column) => column.id === to)!;
    const index = before ? destination.cards.findIndex((item) => item.id === before) : -1;
    destination.cards.splice(index < 0 ? destination.cards.length : index, 0, card);
    columns = next;
    onColumnsChange?.(next);
    onChange?.(next);
    dragging = null;
  }
  function shift(cardId: string, from: string, offset: number) {
    const index = columns.findIndex((column) => column.id === from);
    const target = columns[index + offset];
    if (!target) return;
    dragging = { cardId, columnId: from };
    move(target.id);
  }
  function drop(event: DragEvent, to: string, before?: string) { event.preventDefault(); move(to, before); }
  function add(columnId: string) {
    const title = draft.trim();
    if (!title) return;
    if (onCardAdd) onCardAdd(columnId, title);
    else {
      const next = columns.map((column) => column.id === columnId ? { ...column, cards: [...column.cards, { id: crypto.randomUUID(), title }] } : column);
      columns = next; onColumnsChange?.(next); onChange?.(next);
    }
    draft = ''; adding = '';
  }
  function cardAction(action: 'edit' | 'duplicate' | 'delete', card: KanbanCard, columnId: string) {
    menu = '';
    if (onCardAction) { onCardAction(action, card); return; }
    if (action === 'delete') columns = columns.map((column) => ({ ...column, cards: column.cards.filter((item) => item.id !== card.id) }));
    if (action === 'duplicate') columns = columns.map((column) => column.id === columnId ? { ...column, cards: [...column.cards, { ...card, id: crypto.randomUUID(), title: `${card.title} copy` }] } : column);
    if (action === 'edit') return;
    onColumnsChange?.(columns);
    onChange?.(columns);
  }
</script>
<div class={`bf-kanban-board bf-kanban-board--${variant} ${className}`}>
  {#if searchable}<label class="bf-kanban__search"><Icon name="Search" size="sm" /><input bind:this={searchInput} bind:value={query} aria-label="Filter cards" placeholder="Filter cards by title, tag, or description" />{#if query}<button type="button" aria-label="Clear filter" onclick={() => { query = ''; searchInput?.focus(); }}><Icon name="Close" size="xs" /></button>{/if}</label>{/if}
  <div class="bf-kanban" role="region" aria-label="Kanban board">
    {#each columns as column, columnIndex (column.id)}
      <section class:bf-kanban__collapsed={collapsed.includes(column.id)} style={`--bf-kanban-accent:${column.color ?? '#526c62'}`} ondragover={(event) => event.preventDefault()} ondrop={(event) => drop(event, column.id)} aria-label={column.title}>
        <header><span class="bf-kanban__accent"></span><h3>{column.title}</h3><span class:bf-kanban__over-limit={!!column.limit && column.cards.length > column.limit} class="bf-kanban__count">{column.cards.length}{#if column.limit} / {column.limit}{/if}</span><span class="bf-kanban__head-spacer"></span>
          {#if allowAdd}<button type="button" aria-label={`Add card to ${column.title}`} onclick={() => { adding = column.id; draft = ''; requestAnimationFrame(() => draftInput?.focus()); }}><Icon name="Add" size="sm" /></button>{/if}
          {#if collapsible}<button type="button" aria-label={collapsed.includes(column.id) ? `Expand ${column.title}` : `Collapse ${column.title}`} aria-expanded={!collapsed.includes(column.id)} onclick={() => toggleColumn(column.id)}><Icon name={collapsed.includes(column.id) ? 'ArrowRight' : 'ArrowLeft'} size="sm" /></button>{/if}
        </header>
        {#if !collapsed.includes(column.id)}
          <div class="bf-kanban__cards">
            {#each visible(column.cards) as card (card.id)}
              <article draggable="true" ondragstart={(event) => { dragging = { cardId: card.id, columnId: column.id }; event.dataTransfer?.setData('text/plain', card.id); }} ondragover={(event) => event.preventDefault()} ondrop={(event) => { event.stopPropagation(); drop(event, column.id, card.id); }} ondragend={() => dragging = null}>
                <div class="bf-kanban__card-meta">{#if card.priority}<Badge color={card.priority === 'urgent' || card.priority === 'high' ? 'danger' : card.priority === 'medium' ? 'warning' : 'neutral'} size="sm">{card.priority}</Badge>{/if}{#each (card.tags ?? (card.tag ? [card.tag] : [])) as tag}<span class="bf-kanban__tag">{tag}</span>{/each}</div>
                <button type="button" class="bf-kanban__card-main" onclick={() => onCardClick?.(card)}><strong>{card.title}</strong>{#if card.description}<p>{card.description}</p>{/if}</button>
                {#if card.progress !== undefined}<div class="bf-kanban__progress" role="progressbar" aria-label={`${card.title} progress`} aria-valuenow={card.progress} aria-valuemin="0" aria-valuemax="100"><span style:width={`${Math.max(0, Math.min(100, card.progress))}%`}></span></div>{/if}
                {#if card.assignees?.length || card.dueDate || card.subtasks}<footer><div class="bf-kanban__assignees">{#each card.assignees ?? [] as person (person.name)}<Avatar name={person.name} src={person.avatar} size="xs" />{/each}</div>{#if card.dueDate}<span><Icon name="Calendar" size="xs" />{card.dueDate}</span>{/if}{#if card.subtasks}<span><Icon name="Checkmark" size="xs" />{card.subtasks.completed}/{card.subtasks.total}</span>{/if}</footer>{/if}
                <div class="bf-kanban__moves"><button type="button" aria-label={`Move ${card.title} to previous column`} disabled={columnIndex === 0} onclick={() => shift(card.id, column.id, -1)}><Icon name="ArrowLeft" size="xs" /></button><button type="button" aria-label={`Move ${card.title} to next column`} disabled={columnIndex === columns.length - 1} onclick={() => shift(card.id, column.id, 1)}><Icon name="ArrowRight" size="xs" /></button><div class="bf-kanban__card-spacer"></div><button type="button" aria-label={`Actions for ${card.title}`} aria-expanded={menu === card.id} onclick={() => menu = menu === card.id ? '' : card.id}><Icon name="MenuAlt" size="xs" /></button></div>
                {#if menu === card.id}<div class="bf-kanban__menu" role="group" aria-label={`Actions for ${card.title}`}>{#each ['edit', 'duplicate', 'delete'] as action}<button type="button" onclick={() => cardAction(action as 'edit' | 'duplicate' | 'delete', card, column.id)}>{action}</button>{/each}</div>{/if}
              </article>
            {:else}<p class="bf-kanban__empty">{query ? 'No matching cards' : 'No cards yet'}</p>{/each}
            {#if adding === column.id}<form class="bf-kanban__add" onsubmit={(event) => { event.preventDefault(); add(column.id); }}><input bind:this={draftInput} bind:value={draft} aria-label={`New card title for ${column.title}`} placeholder="Card title" /><div><button type="submit" disabled={!draft.trim()}>Add card</button><button type="button" onclick={() => adding = ''}>Cancel</button></div></form>{/if}
          </div>
        {/if}
      </section>
    {/each}
  </div>
</div>
