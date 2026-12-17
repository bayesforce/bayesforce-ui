import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.svelte'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/sveltekit',
    options: { docgen: false }
  }
};

export default config;
