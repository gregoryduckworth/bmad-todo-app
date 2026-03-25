import { test, expect } from '@playwright/test';
import { submitTodoAndWaitForPersist } from './helpers.js';

test.describe('Todo complete toggle', () => {
  test('can mark complete then mark incomplete again', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Loading todos...')).not.toBeVisible({ timeout: 30_000 });

    await submitTodoAndWaitForPersist(page, 'Toggle me');
    const row = page.getByRole('listitem').filter({ hasText: 'Toggle me' });
    await expect(row).toBeVisible();

    const checkbox = row.getByRole('checkbox');
    await checkbox.check({ force: true });
    await expect(checkbox).toBeChecked();

    await checkbox.uncheck({ force: true });
    await expect(checkbox).not.toBeChecked();
  });
});
