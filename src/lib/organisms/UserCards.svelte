<script lang="ts">
  import Avatar from "../atoms/Avatar.svelte";
  export type UserCard = {
    id: string;
    name: string;
    avatar?: string;
    role?: string;
    email?: string;
    status?: "online" | "offline" | "busy" | "away";
    tags?: string[];
  };
  let {
    users = [],
    layout = "grid",
    onPrimaryAction,
    onSecondaryAction,
  }: {
    users?: UserCard[];
    layout?: "grid" | "list";
    onPrimaryAction?: (user: UserCard) => void;
    onSecondaryAction?: (user: UserCard) => void;
  } = $props();
</script>

<div class={`bf-user-cards bf-user-cards--${layout}`}>
  {#each users as user (user.id)}<article>
      <div class="bf-user-cards__identity">
        <Avatar name={user.name} src={user.avatar} status={user.status} />
        <div>
          <strong>{user.name}</strong>{#if user.role}<span>{user.role}</span
            >{/if}{#if user.email}<small>{user.email}</small>{/if}
        </div>
      </div>
      {#if user.tags?.length}<div class="bf-user-cards__tags">
          {#each user.tags as tag}<span>{tag}</span>{/each}
        </div>{/if}{#if onPrimaryAction || onSecondaryAction}<div
          class="bf-user-cards__actions"
        >
          {#if onPrimaryAction}<button
              type="button"
              onclick={() => onPrimaryAction?.(user)}>View profile</button
            >{/if}{#if onSecondaryAction}<button
              type="button"
              onclick={() => onSecondaryAction?.(user)}>Message</button
            >{/if}
        </div>{/if}
    </article>{/each}
</div>
