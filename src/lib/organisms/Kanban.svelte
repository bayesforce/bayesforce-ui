<script lang="ts">
  export type KanbanCard = {
    id: string;
    title: string;
    description?: string;
    tag?: string;
  };
  export type KanbanColumn = {
    id: string;
    title: string;
    cards: KanbanCard[];
    limit?: number;
  };
  let {
    columns = $bindable<KanbanColumn[]>([]),
    onChange,
    onCardClick,
  }: {
    columns?: KanbanColumn[];
    onChange?: (columns: KanbanColumn[]) => void;
    onCardClick?: (card: KanbanCard) => void;
  } = $props();
  let dragging = $state<{ cardId: string; columnId: string } | null>(null);
  function move(to: string, before?: string) {
    if (!dragging) return;
    const from = columns.find((x) => x.id === dragging?.columnId);
    const target = columns.find((x) => x.id === to);
    const card = from?.cards.find((x) => x.id === dragging?.cardId);
    if (
      !from ||
      !target ||
      !card ||
      (from !== target && target.limit && target.cards.length >= target.limit)
    )
      return;
    const next = columns.map((x) => ({
      ...x,
      cards: x.cards.filter((c) => c.id !== card.id),
    }));
    const dest = next.find((x) => x.id === to)!;
    const index = before ? dest.cards.findIndex((x) => x.id === before) : -1;
    dest.cards.splice(index < 0 ? dest.cards.length : index, 0, card);
    columns = next;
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
  function drop(e: DragEvent, to: string, before?: string) {
    e.preventDefault();
    move(to, before);
  }
</script>

<div class="bf-kanban" aria-label="Kanban board">
  {#each columns as column (column.id)}<section
      ondragover={(e) => e.preventDefault()}
      ondrop={(e) => drop(e, column.id)}
      aria-label={column.title}
    >
      <header>
        <h3>{column.title}</h3>
        <span
          >{column.cards.length}{#if column.limit}
            / {column.limit}{/if}</span
        >
      </header>
      <div class="bf-kanban__cards">
        {#each column.cards as card (card.id)}<article
            draggable="true"
            ondragstart={(e) => {
              dragging = { cardId: card.id, columnId: column.id };
              e.dataTransfer?.setData("text/plain", card.id);
            }}
            ondragover={(e) => e.preventDefault()}
            ondrop={(e) => {
              e.stopPropagation();
              drop(e, column.id, card.id);
            }}
            ondragend={() => (dragging = null)}
          >
            <button type="button" onclick={() => onCardClick?.(card)}
              ><strong>{card.title}</strong>{#if card.description}<p>
                  {card.description}
                </p>{/if}{#if card.tag}<small>{card.tag}</small>{/if}</button
            >
            <div class="bf-kanban__moves">
              <button
                type="button"
                aria-label={`Move ${card.title} to previous column`}
                disabled={columns[0].id === column.id}
                onclick={() => shift(card.id, column.id, -1)}>←</button
              ><button
                type="button"
                aria-label={`Move ${card.title} to next column`}
                disabled={columns.at(-1)?.id === column.id}
                onclick={() => shift(card.id, column.id, 1)}>→</button
              >
            </div>
          </article>{/each}
      </div>
    </section>{/each}
</div>
