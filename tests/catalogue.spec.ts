import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

interface StoryEntry { id: string; title: string; type: string }
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as { entries: Record<string, StoryEntry> };
const components = Object.values(index.entries).filter((entry) =>
  entry.type === 'story' && /^(Atoms|Molecules|Organisms)\//.test(entry.title)
);

test.describe.configure({ mode: 'parallel' });

test('every public component has a Storybook example', () => {
  const exports = [...readFileSync('src/lib/index.ts', 'utf8').matchAll(/export \{ default as (\w+) \}/g)].map((match) => match[1]);
  const titled = new Set(components.map((entry) => entry.title.split('/').at(-1)));
  expect(exports.filter((name) => !titled.has(name))).toEqual([]);
});

test('Welcome links resolve and the page is accessible', async ({ page }) => {
  await page.goto('/iframe.html?id=welcome--introduction&viewMode=story');
  const root = page.locator('#storybook-root');
  await expect(root.locator(':scope > *').first()).toBeVisible({ timeout: 15_000 });
  const links = await root.locator('a[href*="?path=/story/"]').evaluateAll((elements) =>
    elements.map((element) => (element as HTMLAnchorElement).href)
  );
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    const id = new URL(link).searchParams.get('path')?.replace('/story/', '');
    expect(index.entries[id ?? ''], `Missing Storybook story for ${link}`).toBeDefined();
  }
  await expect(root.locator('.use code')).toContainText("import { Button } from '@bayesforce/ui';");
  const result = await new AxeBuilder({ page }).include('#storybook-root').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
});

for (const component of components) {
  test(`${component.id} renders without accessibility violations`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${component.id}&viewMode=story`);
    const root = page.locator('#storybook-root');
    await expect(root.locator(':scope > *').first()).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('.sb-show-errordisplay')).toHaveCount(0);
    const result = await new AxeBuilder({ page }).include('#storybook-root').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  });
}
