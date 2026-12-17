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
    colorPrimary: '#e52329',
    colorSecondary: '#c51b21',
    appBg: '#ffffff',
    appContentBg: '#ffffff',
    appPreviewBg: '#faf9f6',
    appBorderColor: '#e2e1dd',
    appBorderRadius: 6,
    fontBase: '"DM Sans Variable", sans-serif',
    fontCode: 'ui-monospace, SFMono-Regular, Consolas, monospace',
    textColor: '#202124',
    textInverseColor: '#ffffff',
    textMutedColor: '#62666c',
    barTextColor: '#62666c',
    barHoverColor: '#c51b21',
    barSelectedColor: '#c51b21',
    barBg: '#f0efeb',
    buttonBg: '#e52329',
    buttonBorder: '#e52329',
    booleanBg: '#e52329',
    booleanSelectedBg: '#c51b21',
    inputBg: '#ffffff',
    inputBorder: '#d6d5d0',
    inputTextColor: '#202124',
    inputBorderRadius: 6
  })
});
