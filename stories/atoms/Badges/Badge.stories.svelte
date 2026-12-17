<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Badge from '../../../src/lib/atoms/Badges/Badge.svelte';
  import Button from '../../../src/lib/atoms/Button.svelte';
  const colors = ['primary', 'success', 'warning', 'danger', 'info', 'neutral'] as const;
  const variants = ['subtle', 'solid', 'outline'] as const;
  const { Story } = defineMeta({
    title: 'Atoms/Badges/Badge', component: Badge,
    argTypes: {
      color: { control: 'select', options: colors }, variant: { control: 'select', options: variants },
      size: { control: 'select', options: ['sm', 'md', 'lg'] },
      placement: { control: 'select', options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'] },
      prefixIcon: { control: 'select', options: [undefined, 'Check', 'AlertCircle', 'Clock', 'InfoCircle', 'Star'] }
    }
  });
</script>

<Story name="Playground" args={{ color: 'danger', variant: 'solid', size: 'md', count: 5, pulse: true, overflowCount: 99 }}>
  <Button variant="secondary">Notifications</Button>
</Story>
<Story name="Inline icons" asChild><div class="row">
  <Badge color="success" prefixIcon="Check">Approved</Badge><Badge color="danger" prefixIcon="AlertCircle">Failed</Badge>
  <Badge color="warning" prefixIcon="Clock">Pending</Badge><Badge color="info" prefixIcon="InfoCircle">Notice</Badge>
  <Badge color="neutral" prefixIcon="Star">Featured</Badge>
</div></Story>
<Story name="Floating overlays" asChild><div class="row floating">
  <Badge count={5} color="danger" variant="solid"><Button variant="secondary">Inbox</Button></Badge>
  <Badge count={128} overflowCount={99} variant="solid"><Button variant="secondary">Messages</Button></Badge>
  <Badge dot color="danger" variant="solid" pulse><Button variant="secondary">Alerts</Button></Badge>
</div></Story>
<Story name="Live status" asChild><div class="row">
  <Badge color="success" dot pulse>Live production</Badge><Badge color="danger" variant="solid" pulse>Database down</Badge>
  <Badge color="warning" dot>Sync pending</Badge><Badge color="info" variant="outline">Deploying</Badge>
</div></Story>
<Story name="Color and variant matrix" asChild><div class="matrix">
  {#each variants as variant}<div class="row"><strong>{variant}</strong>
    {#each colors as color}<Badge {color} {variant}>{color}</Badge>{/each}
  </div>{/each}
</div></Story>

<style>
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 1rem; }
  .floating { gap: 2.5rem; }
  .matrix { display: grid; gap: 0.25rem; }
  strong { min-width: 4rem; text-transform: capitalize; font: 600 0.8rem var(--bf-font-body); }
</style>
