import type { Preview } from '@storybook/sveltekit';
import '../src/lib/styles.css';
import './preview.css';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    options: {
      storySort: {
        order: ['Welcome', 'Atoms', 'Molecules', 'Organisms']
      }
    },
    backgrounds: {
      options: {
        warm: { name: 'Warm white', value: '#faf9f6' },
        white: { name: 'White', value: '#ffffff' }
      }
    }
  },
  initialGlobals: {
    backgrounds: { value: 'warm' }
  }
};

export default preview;
