<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Divider from '../../src/lib/atoms/Divider.svelte';
  import Card from '../../src/lib/atoms/Card.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Divider', component: Divider });
</script>

<Story name="Playground" asChild><div class="demo"><Divider>OR CONTINUE WITH</Divider></div></Story>
<Story name="Label positions" asChild><Card class="demo"><Divider labelPosition="left">BASIC INFORMATION</Divider><Divider labelPosition="center">OR CONTINUE WITH</Divider><Divider labelPosition="right">ADVANCED SETTINGS</Divider></Card></Story>
<Story name="Line styles" asChild><Card class="demo"><Divider /><Divider variant="dashed" /><Divider variant="dotted" /><div class="inline"><span>Overview</span><Divider orientation="vertical" /><span>Analytics</span><Divider orientation="vertical" variant="dashed" /><span>Settings</span></div></Card></Story>

<style>.demo { display: grid; gap: .7rem; width: min(100%, 560px); margin: 1rem; }.inline { display: flex; align-items: center; min-height: 36px; color: #536057; font: 500 .85rem var(--bf-font-body,sans-serif); }</style>
