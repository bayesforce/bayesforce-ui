import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.svelte'],
  addons: [],
  framework: {
    name: '@storybook/sveltekit',
    options: { docgen: false }
  }
};

export default config;
