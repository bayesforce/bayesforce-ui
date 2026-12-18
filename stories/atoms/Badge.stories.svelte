<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Badge from '../../src/lib/atoms/Badge.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  import Icon from '../../src/lib/atoms/Icon.svelte';
  const colors = ['primary', 'accent', 'success', 'warning', 'danger', 'info', 'neutral'] as const;
  const variants = ['subtle', 'solid', 'outline'] as const;
  const { Story } = defineMeta({
    title: 'Atoms/Badge', component: Badge,
    argTypes: {
      color: { control: 'select', options: colors }, variant: { control: 'select', options: variants },
      size: { control: 'select', options: ['sm', 'md', 'lg'] },
      placement: { control: 'select', options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'] },
      prefixIcon: { control: 'select', options: [undefined, 'Check', 'AlertCircle', 'Clock', 'InfoCircle', 'Star'] }
    }
  });
</script>

<Story name="Playground" args={{ color: 'primary', variant: 'solid', size: 'md', count: 5, floating: true, pulse: false, overflowCount: 99 }}>
  <Button variant="secondary">Notifications</Button>
</Story>
<Story name="Inline icons" asChild><div class="row">
  <Badge color="success" prefixIcon="Check">Approved</Badge><Badge color="danger" prefixIcon="AlertCircle">Failed</Badge>
  <Badge color="warning" prefixIcon="Clock">Pending</Badge><Badge color="info" prefixIcon="InfoCircle">Notice</Badge>
  <Badge color="neutral" prefixIcon="Star">Featured</Badge>
</div></Story>
<Story name="Floating overlays" asChild><div class="row floating">
  <Badge count={5} floating color="primary" variant="solid"><button class="icon-trigger" aria-label="Inbox"><Icon name="Inbox" size="md" /></button></Badge>
  <Badge count={128} floating overflowCount={99} color="primary" variant="solid"><button class="icon-trigger" aria-label="Messages"><Icon name="Chat" size="md" /></button></Badge>
  <Badge dot floating color="accent" variant="solid" pulse><button class="icon-trigger" aria-label="Alerts"><Icon name="Bell" size="md" /></button></Badge>
</div></Story>
<Story name="Live status" asChild><div class="row">
  <Badge color="success" dot pulse>Live production</Badge><Badge color="warning" dot>Sync pending</Badge>
  <Badge color="info" dot>Deploying</Badge><Badge color="neutral" dot>Maintenance</Badge>
  <Badge color="danger" variant="outline">Database down</Badge>
</div></Story>
<Story name="Color and variant matrix" asChild><div class="matrix">
  {#each variants as variant}<div class="row"><strong>{variant}</strong>
    {#each colors as color}<Badge {color} {variant}>{color}</Badge>{/each}
  </div>{/each}
</div></Story>

<style>
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 1rem; }
  .floating { gap: 2.25rem; padding: 2rem; }
  .icon-trigger { display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border: 1px solid var(--bf-border-gray); border-radius: 12px; background: white; color: var(--bf-graphite); cursor: pointer; box-shadow: 0 2px 8px rgb(32 33 36 / 4%); }
  .matrix { display: grid; gap: 0.25rem; }
  strong { min-width: 4rem; text-transform: capitalize; font: 600 0.8rem var(--bf-font-body); }
</style>
