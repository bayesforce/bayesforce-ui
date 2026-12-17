<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Select from '../../src/lib/molecules/Select.svelte';
  const options = [
    { value: 'closer', label: 'Closer', description: 'Sales workflow', icon: 'UserGroup' as const, group: 'Products' },
    { value: 'mender', label: 'Mender', description: 'Service workflow', icon: 'Settings' as const, group: 'Products' },
    { value: 'seeker', label: 'Seeker', description: 'Research workflow', icon: 'Search' as const, group: 'Products' },
    { value: 'legacy', label: 'Legacy product', disabled: true, group: 'Other' }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Select', component: Select });
</script>
<script lang="ts">let selected = $state('mender');</script>
<Story name="Playground" args={{ options, label: 'Product', placeholder: 'Choose a product', searchable: true, clearable: true, helperText: 'Search by product name.' }} />
<Story name="Selected and validation" asChild><div class="sample"><Select {options} label="Product" bind:value={selected} searchable clearable /><p>Selected: {selected || 'none'}</p><Select {options} label="Required product" error="Choose a product to continue." /></div></Story>
<style>.sample{display:grid;gap:17px;max-width:380px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
