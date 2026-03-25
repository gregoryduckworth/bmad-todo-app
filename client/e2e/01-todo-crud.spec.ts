import { test, expect } from '@playwright/test';
import { submitTodoAndWaitForPersist } from './helpers.js';

test.describe('Todo CRUD', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
    await expect(page.getByText('Loading todos...')).not.toBeVisible({ timeout: 30_000 });
  });

  test('displays empty state when no todos exist', async ({ page }) => {
    await expect(page.getByText('No todos yet')).toBeVisible();
  });

  test('creates a new todo', async ({ page }) => {
    await submitTodoAndWaitForPersist(page, 'Buy groceries');
    await expect(page.getByText('Buy groceries')).toBeVisible();
  });

  test('completes a todo', async ({ page }) => {
    await submitTodoAndWaitForPersist(page, 'Test task');
    const row = page.getByRole('listitem').filter({ hasText: 'Test task' });
    await expect(row).toBeVisible();
    const checkbox = row.getByRole('checkbox');
    await checkbox.check({ force: true });
    await expect(checkbox).toBeChecked();
  });

  test('deletes a todo with confirmation', async ({ page }) => {
    await submitTodoAndWaitForPersist(page, 'Delete me');
    await expect(page.getByRole('listitem').filter({ hasText: 'Delete me' })).toBeVisible();

    await page.getByRole('button', { name: /Delete "Delete me"/ }).click({ force: true });

    const confirmDialog = page.getByRole('alertdialog', { name: 'Confirm delete' });
    await confirmDialog.getByRole('button', { name: 'Delete', exact: true }).click();

    await expect(page.getByText('Delete me')).not.toBeVisible();
  });

  test('cancels a delete', async ({ page }) => {
    await submitTodoAndWaitForPersist(page, 'Keep me');
    await expect(page.getByRole('listitem').filter({ hasText: 'Keep me' })).toBeVisible();

    await page.getByRole('button', { name: /Delete "Keep me"/ }).click({ force: true });
    await page.getByRole('alertdialog', { name: 'Confirm delete' }).getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('Keep me')).toBeVisible();
  });
});
