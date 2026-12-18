<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import TerminalEditor from '../../src/lib/organisms/TerminalEditor.svelte';
  const { Story } = defineMeta({ title: 'Organisms/TerminalEditor', component: TerminalEditor });
</script>

<script lang="ts">
  import type { TerminalLine } from '../../src/lib/organisms/TerminalEditor.svelte';

  let lines = $state<TerminalLine[]>([
    { id: 'start', text: 'Workspace ready. Type help to see available commands.', kind: 'output' }
  ]);

  // Storybook simulates a shell. Consumers supply their own command handler.
  async function run(command: string) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    const [name, ...arguments_] = command.split(/\s+/);
    if (name === 'clear') { lines = []; return; }

    let text: string;
    let kind: 'output' | 'error' = 'output';
    switch (name) {
      case 'help': text = 'Commands: help  pwd  ls  echo  date  clear'; break;
      case 'pwd': text = '/home/sagar/workspace'; break;
      case 'ls': text = 'apps/  packages/  README.md'; break;
      case 'echo': text = arguments_.join(' '); break;
      case 'date': text = new Date().toLocaleString(); break;
      default: text = `bash: ${name}: command not found`; kind = 'error';
    }
    lines = [...lines, { id: crypto.randomUUID(), text, kind }];
  }
</script>

<Story name="Bash session" asChild>
  <div class="demo">
    <TerminalEditor bind:lines prompt="sagar@bayesforce:~$" title="sagar@bayesforce: ~" onSubmit={run} minHeight="380px" />
  </div>
</Story>

<Story name="Light terminal" args={{
  lines: [
    { id: '1', text: 'pwd', prompt: 'guest@workspace:~$', kind: 'input' },
    { id: '2', text: '/home/guest/workspace', kind: 'output' }
  ],
  prompt: 'guest@workspace:~$', title: 'guest@workspace: ~',
  variant: 'light', readOnly: true, minHeight: '220px'
}} />

<style>.demo { max-width: 840px; padding: 24px; font-family: var(--bf-font-body); }</style>
