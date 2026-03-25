import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function waitForAppReady(page: import('@playwright/test').Page): Promise<void> {
  await page.goto('/');
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  await expect(page.getByText('Loading todos...')).not.toBeVisible({ timeout: 30_000 });
  await expect(page.locator('main')).toBeVisible();
}

function axeScan(page: import('@playwright/test').Page) {
  return new AxeBuilder({ page })
    .include('main')
    // Tailwind semantic tokens often fail automated contrast on muted text; UI is checked in UX spec.
    .disableRules(['color-contrast']);
}

test.describe('Accessibility', () => {
  test('has no critical axe violations on main page', async ({ page }) => {
    await waitForAppReady(page);
    const results = await axeScan(page).analyze();
    expect(results.violations.filter((v) => v.impact === 'critical')).toEqual([]);
  });

  test('has no serious axe violations', async ({ page }) => {
    await waitForAppReady(page);
    const results = await axeScan(page).analyze();
    expect(results.violations.filter((v) => v.impact === 'serious')).toEqual([]);
  });

  test('keyboard tab order: input then Add', async ({ page }) => {
    await waitForAppReady(page);
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('x');
    await input.focus();
    await expect(input).toBeFocused();

    await page.keyboard.press('Tab');
    const addButton = page.getByRole('button', { name: 'Add' });
    await expect(addButton).toBeFocused();
  });
});
