<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Skeleton from '../../src/lib/atoms/Skeleton.svelte';
  import Card from '../../src/lib/atoms/Card.svelte';
  import Switch from '../../src/lib/atoms/Switch.svelte';
  import Avatar from '../../src/lib/atoms/Avatar.svelte';
  import Badge from '../../src/lib/atoms/Badge.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  import TextInput from '../../src/lib/atoms/TextInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Skeleton', component: Skeleton });
</script>
<script lang="ts">let loading = $state(true);</script>

<Story name="Playground" asChild><Card class="narrow"><Skeleton avatar title paragraph={{ rows: 3 }} /></Card></Story>
<Story name="Loading to content" asChild><div class="showcase">
  <Card class="control"><div><strong>Interactive loading state</strong><p>Toggle to see placeholders become populated content.</p></div><Switch checked={loading} label={loading ? 'Loading' : 'Ready'} onCheckedChange={(checked) => loading = checked} /></Card>
  <Card class="section"><h3>Profile summary</h3><Skeleton {loading} avatar title paragraph={{ rows: 3 }}><div class="profile"><Avatar name="Sagar" /><div><div class="profile-heading"><strong>Bayesforce Studio</strong><Badge color="neutral">Active</Badge></div><p>Shared components and design tokens are ready for product teams.</p><div class="actions"><Button size="sm">Open studio</Button><Button size="sm" variant="outline">Details</Button></div></div></div></Skeleton></Card>
  <Card class="section"><h3>Individual placeholders</h3><div class="blocks"><div><span>Avatars and buttons</span><div class="inline">{#if loading}<Skeleton variant="avatar" size="sm" /><Skeleton variant="avatar" /><Skeleton variant="avatar" size="lg" /><Skeleton variant="button" size="sm" /><Skeleton variant="button" shape="pill" /><Skeleton variant="button" size="lg" />{:else}<Avatar name="Ada" size="sm" /><Avatar name="Maya" /><Avatar name="Ravi" size="lg" /><Button size="sm">Small action</Button><Button rounded>Continue</Button><Button size="lg">Large action</Button>{/if}</div></div>
  <div><span>Media and inputs</span><div class="inline media">{#if loading}<Skeleton variant="image" width={180} height={120} /><div class="input-stack"><Skeleton variant="input" size="sm" block /><Skeleton variant="input" block /><Skeleton variant="input" size="lg" block /></div>{:else}<div class="media-ready">Media preview</div><div class="input-stack"><TextInput size="sm" value="Small field" /><TextInput value="Standard field" /><TextInput size="lg" value="Large field" /></div>{/if}</div></div>
  <div><span>Title and paragraph</span>{#if loading}<Skeleton variant="title" width="45%" /><Skeleton variant="paragraph" rows={3} width={['100%','92%','60%']} />{:else}<h4>Component architecture</h4><p>Build interfaces from a common set of accessible controls, surfaces, and patterns.</p>{/if}</div></div></Card>
</div></Story>
<Story name="Static placeholders" asChild><Card class="narrow"><Skeleton active={false} avatar title paragraph={{ rows: 2 }} round /></Card></Story>

<style>.showcase { display: grid; gap: 1.25rem; max-width: 680px; padding: 1rem; }:global(.bf-card.narrow) { max-width: 520px; margin: 1rem; }:global(.bf-card.control) { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }.control p { margin: .3rem 0 0; color: #737b75; font-size: .75rem; }.section h3 { margin: 0 0 1.25rem; font-size: .9rem; }.profile { display: flex; align-items: start; gap: 1rem; }.profile > div:last-child { flex: 1; }.profile-heading,.actions,.inline { display: flex; align-items: center; flex-wrap: wrap; gap: .65rem; }.profile p { max-width: 46ch; margin: .5rem 0 1rem; color: #62666c; font-size: .85rem; line-height: 1.5; }.blocks { display: grid; gap: 1.4rem; }.blocks > div > span { display: block; margin-bottom: .6rem; color: #62666c; font-size: .75rem; }.media { align-items: start; }.input-stack { display: grid; gap: .6rem; flex: 1; min-width: 200px; }.media-ready { display: grid; place-items: center; width: 180px; height: 120px; border-radius: 8px; background: #e7ebe7; color: #52685b; font-size: .8rem; }.blocks h4 { margin: 0 0 .5rem; }.blocks p { max-width: 52ch; margin: 0; font-size: .85rem; line-height: 1.5; }</style>
