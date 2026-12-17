<script lang="ts">
  import Avatar from "../atoms/Avatar.svelte";
  export type UserDisplayItem = {
    id: string;
    name: string;
    avatar?: string;
    subtitle?: string;
    description?: string;
    status?: "online" | "offline" | "busy" | "away";
  };
  let {
    users = [],
    selected = $bindable<string[]>([]),
    selectable = false,
    onSelect,
  }: {
    users?: UserDisplayItem[];
    selected?: string[];
    selectable?: boolean;
    onSelect?: (user: UserDisplayItem) => void;
  } = $props();
  function choose(user: UserDisplayItem) {
    selected = selected.includes(user.id)
      ? selected.filter((id) => id !== user.id)
      : [...selected, user.id];
    onSelect?.(user);
  }
</script>

<ul class="bf-user-list">
  {#each users as user (user.id)}<li>
      {#if selectable}<input
          type="checkbox"
          aria-label={`Select ${user.name}`}
          checked={selected.includes(user.id)}
          onchange={() => choose(user)}
        />{/if}<Avatar
        name={user.name}
        src={user.avatar}
        status={user.status}
        size="sm"
      />
      <div>
        <strong>{user.name}</strong>{#if user.subtitle}<small
            >{user.subtitle}</small
          >{/if}{#if user.description}<p>{user.description}</p>{/if}
      </div>
    </li>{/each}
</ul>
