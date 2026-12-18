<script lang="ts">
  import Avatar from '../atoms/Avatar.svelte'; import Badge from '../atoms/Badge.svelte'; import Icon from '../atoms/Icon.svelte';
  export type UserDisplayItem = { id: string; name: string; avatar?: string; subtitle?: string; description?: string; role?: string; email?: string; status?: 'online' | 'offline' | 'busy' | 'away'; statusLabel?: string; statusColor?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'; disabled?: boolean };
  let { users = [], selected = $bindable<string[]>([]), selectable = false, searchable = true, searchPlaceholder = 'Search members', actionLabel = 'View', onSelect, onSelectionChange, onUserClick, onUserAction, class: className = '' }: {
    users?: UserDisplayItem[]; selected?: string[]; selectable?: boolean; searchable?: boolean; searchPlaceholder?: string; actionLabel?: string;
    onSelect?: (user: UserDisplayItem) => void; onSelectionChange?: (ids: string[]) => void; onUserClick?: (user: UserDisplayItem) => void; onUserAction?: (user: UserDisplayItem) => void; class?: string;
  } = $props();
  let query = $state('');
  let filtered = $derived(users.filter((user) => `${user.name} ${user.role ?? user.subtitle ?? ''} ${user.email ?? user.description ?? ''}`.toLowerCase().includes(query.trim().toLowerCase())));
  function choose(user: UserDisplayItem) { if (user.disabled) return; selected = selected.includes(user.id) ? selected.filter((id) => id !== user.id) : [...selected, user.id]; onSelect?.(user); onSelectionChange?.(selected); }
</script>
<div class={`bf-user-list ${className}`}><div class="bf-user-list__header"><strong>People <span>{users.length}</span></strong>{#if selected.length}<small>{selected.length} selected</small>{/if}</div>
  {#if searchable}<label class="bf-user-list__search"><Icon name="Search" size="sm" /><input bind:value={query} placeholder={searchPlaceholder} aria-label={searchPlaceholder} /></label>{/if}
  <ul>{#each filtered as user (user.id)}<li class:bf-user-list__disabled={user.disabled}>
    {#if selectable}<input type="checkbox" aria-label={`Select ${user.name}`} checked={selected.includes(user.id)} disabled={user.disabled} onchange={() => choose(user)} />{/if}
    <Avatar name={user.name} src={user.avatar} status={user.status} size="sm" />
    <div class="bf-user-list__info"><strong>{user.name}</strong>{#if user.role || user.subtitle}<small>{user.role ?? user.subtitle}</small>{/if}{#if user.email || user.description}<p>{user.email ?? user.description}</p>{/if}</div>
    {#if user.statusLabel}<Badge color={user.statusColor ?? 'neutral'} size="sm">{user.statusLabel}</Badge>{/if}
    {#if onUserAction}<button type="button" class="bf-user-list__action" disabled={user.disabled} onclick={() => onUserAction?.(user)}>{actionLabel}</button>{:else if onUserClick}<button type="button" class="bf-user-list__action" disabled={user.disabled} onclick={() => onUserClick?.(user)}>View</button>{/if}
  </li>{:else}<li class="bf-user-list__empty">No matching people</li>{/each}</ul>
</div>
