import { addons, type State } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  layout: {
    navSize: 300,
    rightPanelWidth: 340,
    panelPosition: 'right'
  },
  layoutCustomisations: {
    showPanel(state: State, defaultValue: boolean) {
      return state.storyId === 'welcome--introduction' ? false : defaultValue;
    }
  },
  sidebar: { showRoots: true },
  theme: create({
    base: 'light',
    brandTitle: 'Bayesforce UI Studio',
    brandUrl: '/?path=/story/welcome--introduction',
    brandTarget: '_self',
    brandImage: '/brand/bayesforce-wordmark.svg',
    colorPrimary: '#202124',
    colorSecondary: '#303438',
    appBg: '#ffffff',
    appContentBg: '#ffffff',
    appPreviewBg: '#fdfdfc',
    appBorderColor: '#e7e7e4',
    appBorderRadius: 6,
    fontBase: '"DM Sans Variable", sans-serif',
    fontCode: 'ui-monospace, SFMono-Regular, Consolas, monospace',
    textColor: '#202124',
    textInverseColor: '#ffffff',
    textMutedColor: '#62666c',
    barTextColor: '#62666c',
    barHoverColor: '#303438',
    barSelectedColor: '#202124',
    barBg: '#f6f6f4',
    buttonBg: '#f3f4f3',
    buttonBorder: '#dfe2e0',
    booleanBg: '#f3f4f3',
    booleanSelectedBg: '#202124',
    inputBg: '#ffffff',
    inputBorder: '#d6d5d0',
    inputTextColor: '#202124',
    inputBorderRadius: 6
  })
});
