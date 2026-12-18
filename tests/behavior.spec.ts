import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function story(page: Page, id: string) {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`);
  await expect(page.locator('#storybook-root > *').first()).toBeVisible({ timeout: 15_000 });
}

async function expectAccessible(page: Page) {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
}

test('range slider keeps handles ordered when dragged past each other', async ({ page }) => {
  await story(page, 'atoms-slider--range-and-marks');
  const handles = page.locator('.bf-slider').first().locator('input[type="range"]');
  await handles.nth(0).evaluate((input: HTMLInputElement) => { input.value = '95'; input.dispatchEvent(new Event('input', { bubbles: true })); });
  await expect(handles.nth(0)).toHaveValue('80');
  await handles.nth(1).evaluate((input: HTMLInputElement) => { input.value = '10'; input.dispatchEvent(new Event('input', { bubbles: true })); });
  await expect(handles.nth(1)).toHaveValue('80');
});

test('score binds a number and reports that number', async ({ page }) => {
  await story(page, 'molecules-scoreinput--bound-score');
  await page.getByRole('button', { name: 'Score 5' }).click();
  await expect(page.locator('output')).toHaveText('Score: 5');
  await expect(page.getByRole('button', { name: 'Score 5' })).toHaveAttribute('aria-pressed', 'true');
});

test('color starts empty and emits only a chosen value', async ({ page }) => {
  await story(page, 'molecules-colorinput--bound-color');
  await expect(page.getByRole('textbox', { name: 'Color value' })).toHaveValue('');
  await expect(page.locator('output')).toHaveText('Color: none selected');
  await page.getByRole('button', { name: 'Open color picker' }).click();
  await page.getByRole('button', { name: 'Select #303438' }).click();
  await expect(page.locator('output')).toHaveText('Color: #303438');
});

test('external code updates do not report a user edit', async ({ page }) => {
  await story(page, 'organisms-codeeditor--external-updates');
  await page.getByRole('button', { name: 'Replace source' }).click();
  await expect(page.locator('.cm-content')).toContainText('const source = 2;');
  await expect(page.locator('.demo > p')).toHaveText('User edits: 0');
  await page.locator('.cm-content').fill('const source = 3;');
  await expect(page.locator('.demo > p')).toHaveText('User edits: 1');
});

test('table selection reports the visible page', async ({ page }) => {
  await story(page, 'organisms-table--team-directory');
  await page.getByRole('checkbox', { name: 'Select all visible rows' }).check();
  await expect(page.locator('.demo > p')).toContainText('3 selected');
});

test('Kanban respects a column work limit', async ({ page }) => {
  await story(page, 'organisms-kanban--project-board');
  await page.getByRole('button', { name: 'Move Map the onboarding journey to next column' }).click();
  await expect(page.getByRole('region', { name: 'Kanban board' }).locator('section').nth(1)).toContainText('Map the onboarding journey');
  await page.getByRole('button', { name: 'Move Draft API integration guide to next column' }).click();
  await expect(page.getByRole('region', { name: 'Kanban board' }).locator('section').nth(0)).toContainText('Draft API integration guide');
});

test('push drawer shares layout with the page and closes', async ({ page }) => {
  await story(page, 'organisms-drawerpush--context-inspector');
  const panel = page.locator('.bf-drawer-push__panel');
  await expect(panel).toBeVisible();
  await expect(page.locator('.bf-drawer-push dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Close panel' }).click();
  await expect(panel).toHaveAttribute('aria-hidden', 'true');
});

test('select updates bound value and can clear it', async ({ page }) => {
  await story(page, 'molecules-select--selected-and-validation');
  const select = page.getByRole('combobox', { name: 'Product', exact: true });
  await select.click();
  await expectAccessible(page);
  await page.getByRole('option', { name: /Closer/ }).click();
  await expect(page.locator('.sample > p')).toHaveText('Selected: closer');
  await page.getByRole('button', { name: 'Clear selection' }).click();
  await expect(page.locator('.sample > p')).toHaveText('Selected: none');
});

test('nested dropdown action updates the selection', async ({ page }) => {
  await story(page, 'molecules-dropdown--nested-actions-and-keyboard-navigation');
  await page.getByRole('button', { name: 'Document actions' }).click();
  await expectAccessible(page);
  await page.getByRole('menuitem', { name: /Export/ }).hover();
  await page.getByRole('menuitem', { name: /PDF document/ }).click();
  await expect(page.locator('.demo > p').first()).toHaveText('PDF document');
});

test('modal traps focus and closes with Escape', async ({ page }) => {
  await story(page, 'organisms-modal--review-changes');
  await page.getByRole('button', { name: 'Review changes' }).click();
  const dialog = page.getByRole('dialog', { name: 'Publish workspace changes' });
  await expect(dialog).toBeVisible();
  await expectAccessible(page);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('tree expansion exposes children and preserves selection', async ({ page }) => {
  await story(page, 'molecules-tree--multiple-selection');
  await page.getByRole('button', { name: 'Collapse atoms' }).click();
  await expect(page.getByRole('treeitem', { name: /Button.svelte/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'Expand atoms' }).click();
  await page.getByRole('treeitem', { name: /Button.svelte/ }).click();
  await expect(page.locator('.demo > p')).toContainText('button');
});

test('accordion keeps independent panels open and labels their content', async ({ page }) => {
  await story(page, 'molecules-accordion--multiple-panels');
  const setup = page.getByRole('button', { name: /How do I get started/ });
  const support = page.getByRole('button', { name: /Where can I get help/ });
  await expect(setup).toHaveAttribute('aria-expanded', 'true');
  await support.click();
  await expect(support).toHaveAttribute('aria-expanded', 'true');
  await expect(setup).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region', { name: /Where can I get help/ })).toBeVisible();
  await setup.click();
  await expect(setup).toHaveAttribute('aria-expanded', 'false');
  await expect(support).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('button', { name: 'Archived workspace' })).toBeDisabled();
});

test('terminal waits for command output before showing the next prompt', async ({ page }) => {
  await story(page, 'organisms-terminaleditor--bash-session');
  const command = page.getByRole('textbox', { name: 'Terminal command' });
  await command.fill('hello');
  await command.press('Enter');
  await expect(page.locator('.bf-terminal__line--input').last()).toContainText('hello');
  await expect(command).toHaveCount(0);
  await expect(page.locator('.bf-terminal__line--error').last()).toHaveText('bash: hello: command not found');
  await expect(command).toBeVisible();
  await expect(command).toBeFocused();
});

test('collapsed sidebar removes submenu space and opens its flyout', async ({ page }) => {
  await story(page, 'organisms-sidebar--workspace-shell');
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await expect(page.locator('.bf-sidebar__sublist')).toHaveCount(0);
  const projects = page.getByRole('button', { name: 'Projects', exact: true });
  await projects.hover();
  const flyout = page.getByRole('dialog', { name: 'Projects' });
  await expect(flyout).toBeVisible();
  await flyout.getByRole('button', { name: 'Archive' }).click();
  await expect(page.locator('main h2')).toHaveText('Archive');
  await expect(page.locator('.bf-sidebar')).toHaveClass(/bf-sidebar--collapsed/);
});

test('checkbox cards toggle from the whole label and keyboard', async ({ page }) => {
  await story(page, 'molecules-checkboxgroup--card-choices');
  const push = page.getByRole('checkbox', { name: /Push notifications/ });
  await page.getByText('Updates on your device as they happen').click();
  await expect(push).toBeChecked();
  await expect(page.locator('.sample > p')).toHaveText('Selected: email, push');
  await push.focus();
  await page.keyboard.press('Space');
  await expect(push).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: /Legacy channel/ })).toBeDisabled();
});
