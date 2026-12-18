<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Cascader from '../../src/lib/molecules/Cascader.svelte';
  import type { CascaderOption } from '../../src/lib/molecules/Cascader.svelte';
  const options: CascaderOption[] = [
    { value: 'product', label: 'Product', icon: 'Dashboard', children: [
      { value: 'design', label: 'Design', children: [{ value: 'components', label: 'Components' }, { value: 'patterns', label: 'Patterns' }] },
      { value: 'engineering', label: 'Engineering', children: [{ value: 'frontend', label: 'Frontend' }, { value: 'backend', label: 'Backend' }] }
    ] },
    { value: 'operations', label: 'Operations', icon: 'Settings', children: [{ value: 'finance', label: 'Finance' }, { value: 'people', label: 'People' }] }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Cascader', component: Cascader });
</script>
<script lang="ts">let path = $state<string[]>(['product', 'design', 'components']);</script>
<Story name="Playground" args={{ options, label: 'Workspace path', defaultValue: ['product', 'design', 'components'], clearable: true }} />
<Story name="Hover expansion" asChild><div class="sample"><Cascader {options} label="Choose a destination" expandTrigger="hover" bind:value={path} /><p>Path: {path.join(' / ') || 'none'}</p></div></Story>
<style>.sample{display:grid;gap:14px;max-width:410px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
