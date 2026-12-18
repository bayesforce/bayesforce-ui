<script lang="ts">
  import Avatar from '../atoms/Avatar.svelte';
  import Icon from '../atoms/Icon.svelte';
  export type UserCard = { id: string; name: string; avatar?: string; role?: string; email?: string; status?: 'online' | 'offline' | 'busy' | 'away'; tags?: string[]; stats?: { projects?: number; tasks?: number; score?: number } };
  let { users = [], layout = 'grid', primaryLabel = 'View profile', onPrimaryAction, onSecondaryAction, class: className = '' }: {
    users?: UserCard[]; layout?: 'grid' | 'list'; primaryLabel?: string;
    onPrimaryAction?: (user: UserCard) => void; onSecondaryAction?: (user: UserCard) => void; class?: string;
  } = $props();
</script>
<div class={`bf-user-cards bf-user-cards--${layout} ${className}`}>
  {#each users as user (user.id)}<article><div class="bf-user-cards__identity"><Avatar name={user.name} src={user.avatar} status={user.status} /><div><strong>{user.name}</strong>{#if user.role}<span>{user.role}</span>{/if}{#if user.email}<small>{user.email}</small>{/if}</div></div>
    {#if user.tags?.length}<div class="bf-user-cards__tags">{#each user.tags as tag}<span>{tag}</span>{/each}</div>{/if}
    {#if user.stats}<dl class="bf-user-cards__stats">{#if user.stats.projects !== undefined}<div><dt>Projects</dt><dd>{user.stats.projects}</dd></div>{/if}{#if user.stats.tasks !== undefined}<div><dt>Tasks</dt><dd>{user.stats.tasks}</dd></div>{/if}{#if user.stats.score !== undefined}<div><dt>Score</dt><dd>{user.stats.score}%</dd></div>{/if}</dl>{/if}
    {#if onPrimaryAction || onSecondaryAction}<div class="bf-user-cards__actions">{#if onPrimaryAction}<button type="button" class="bf-user-cards__primary" onclick={() => onPrimaryAction?.(user)}>{primaryLabel}</button>{/if}{#if onSecondaryAction}<button type="button" class="bf-user-cards__secondary" aria-label={`Message ${user.name}`} onclick={() => onSecondaryAction?.(user)}><Icon name="Mail" size="sm" /></button>{/if}</div>{/if}
  </article>{/each}
</div>
