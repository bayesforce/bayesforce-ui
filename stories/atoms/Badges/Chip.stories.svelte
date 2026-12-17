<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Chip from '../../../src/lib/atoms/Badges/Chip.svelte';
  import Avatar from '../../../src/lib/atoms/Badges/Avatar.svelte';
  const { Story } = defineMeta({
    title: 'Atoms/Badges/Chip', component: Chip,
    argTypes: {
      color: { control: 'select', options: ['primary', 'accent', 'success', 'warning', 'danger', 'info', 'neutral'] },
      variant: { control: 'select', options: ['subtle', 'solid', 'outline'] },
      shape: { control: 'select', options: ['rounded', 'pill'] },
      size: { control: 'select', options: ['sm', 'md', 'lg'] },
      prefixIcon: { control: 'select', options: [undefined, 'Code', 'Tag', 'Star', 'Check', 'Lock'] }
    }
  });
</script>

<script lang="ts">
  let selected = $state<string[]>(['React', 'TypeScript']);
  let removable = $state<string[]>(['Design system', 'Enterprise', 'Machine learning']);
</script>

<Story name="Playground" args={{ color: 'primary', variant: 'subtle', shape: 'rounded', removable: true, prefixIcon: 'Code' }}>React.js</Story>
<Story name="Selectable filters" asChild><div class="row">
  {#each ['React', 'TypeScript', 'Python', 'Docker', 'GraphQL'] as tag}
    <Chip shape="pill" selected={selected.includes(tag)} onclick={() => selected = selected.includes(tag) ? selected.filter((value) => value !== tag) : [...selected, tag]}>{tag}</Chip>
  {/each}
</div></Story>
<Story name="Removable tags" asChild><div class="row">
  {#each removable as tag (tag)}
    <Chip color="info" prefixIcon="Tag" removable removeLabel={`Remove ${tag}`} onRemove={() => removable = removable.filter((value) => value !== tag)}>{tag}</Chip>
  {/each}
</div></Story>
<Story name="Icon and avatar leads" asChild><div class="row">
  <Chip color="neutral" shape="pill">{#snippet avatar()}<Avatar name="Sagar Shah" size="xs" color="#d7c6ed" />{/snippet}Sagar Shah</Chip>
  <Chip color="warning" prefixIcon="Star">4.9 rating</Chip>
  <Chip color="success" variant="solid" prefixIcon="Check">Verified user</Chip>
  <Chip color="danger" variant="outline" prefixIcon="Lock">Restricted</Chip>
</div></Story>

<style>.row { display: flex; align-items: center; flex-wrap: wrap; gap: 0.75rem; padding: 1rem; }</style>
