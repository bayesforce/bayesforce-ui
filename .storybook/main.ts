import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.svelte'],
  addons: [],
  staticDirs: [
    { from: '../stories/assets', to: '/brand' },
    { from: '../stories/assets/favicon.svg', to: '/favicon.svg' },
    { from: './assets', to: '/fonts' }
  ],
  features: {
    sidebarOnboardingChecklist: false,
    menuOnboardingChecklist: false
  },
  framework: {
    name: '@storybook/sveltekit',
    options: { docgen: false }
  }
};

export default config;
