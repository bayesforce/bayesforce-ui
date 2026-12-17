<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import CountDown from '../../src/lib/atoms/CountDown.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/CountDown', component: CountDown,
    argTypes: {
      target: { control: 'number' },
      format: { control: 'select', options: ['hh:mm:ss', 'mm:ss', 'dd:hh:mm:ss'] },
      variant: { control: 'select', options: ['default', 'warning', 'danger', 'pill'] },
      size: { control: 'select', options: ['sm', 'md', 'lg'] },
      withIcon: { control: 'boolean' }
    }
  });
</script>

<script lang="ts">let finished = $state(false);</script>

<Story name="Playground" args={{ target: 3600, label: 'Time remaining', format: 'hh:mm:ss', variant: 'default', size: 'md', withIcon: true }} />
<Story name="Formats" asChild><div class="row"><CountDown target={90} format="mm:ss" label="Short" /><CountDown target={3720} format="hh:mm:ss" label="Standard" /><CountDown target={90061} format="dd:hh:mm:ss" label="Long" /></div></Story>
<Story name="States" asChild><div class="row"><CountDown target={7200} label="Default" /><CountDown target={500} variant="warning" label="Warning" /><CountDown target={45} label="Final minute" /><CountDown target={3600} variant="pill" label="Pill" /></div></Story>
<Story name="Completion" asChild><div class="row"><CountDown target={5} format="mm:ss" onFinish={() => finished = true} /><span aria-live="polite">{finished ? 'Time is up' : 'Waiting for the timer'}</span></div></Story>

<style>.row { display: flex; flex-wrap: wrap; align-items: center; gap: 1.4rem; padding: 1rem; }</style>
