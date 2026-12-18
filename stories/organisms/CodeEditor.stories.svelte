<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import CodeEditor from '../../src/lib/organisms/CodeEditor.svelte';
  const { Story } = defineMeta({ title: 'Organisms/CodeEditor', component: CodeEditor });
</script>
<script lang="ts">
  let code = $state('type Person = { name: string; role: string };\n\nconst greet = (person: Person) => {\n  return `Hello, ${person.name}`;\n};');
  let language = $state('typescript');
  let externalCode = $state('const source = 1;');
  let edits = $state(0);
</script>
<Story name="IDE workspace" asChild><div class="demo"><CodeEditor bind:value={code} bind:language label="Component source" /><p>{code.length} characters · {language}</p></div></Story>
<Story name="Light JSON editor" args={{ value: '{\n  "name": "Bayesforce",\n  "active": true\n}', language: 'json', variant: 'light', label: 'Configuration' }} />
<Story name="Read only preview" args={{ value: 'SELECT name, status\nFROM projects\nWHERE status = \'active\';', language: 'sql', readOnly: true, showLanguageSelect: false, showStatusFooter: false, label: 'Query preview' }} />
<Story name="External updates" asChild><div class="demo"><button type="button" onclick={() => externalCode = 'const source = 2;'}>Replace source</button><CodeEditor value={externalCode} onValueChange={() => edits++} label="External source" /><p>User edits: {edits}</p></div></Story>
<style>.demo{max-width:850px;padding:24px;font-family:var(--bf-font-body)}.demo p{font-size:11px;color:#536158}</style>
