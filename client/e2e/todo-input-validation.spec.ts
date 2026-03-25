import { test, expect } from '@playwright/test';

test.describe('Todo input validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
    await expect(page.getByText('Loading todos...')).not.toBeVisible({ timeout: 30_000 });
  });

  test('disables Add when input is empty', async ({ page }) => {
    const add = page.getByRole('button', { name: 'Add' });
    await expect(add).toBeDisabled();
  });

  test('enables Add when input has text', async ({ page }) => {
    await page.getByPlaceholder('What needs to be done?').fill('x');
    await expect(page.getByRole('button', { name: 'Add' })).toBeEnabled();
  });

  test('does not add a todo for whitespace-only input', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    const before = await page.getByRole('listitem').count();
    await input.fill('   ');
    await input.press('Enter');
    await expect(page.getByRole('listitem')).toHaveCount(before);
  });

  test('shows character remainder when typing past 200 characters', async ({ page }) => {
    const long = 'a'.repeat(201);
    await page.getByPlaceholder('What needs to be done?').fill(long);
    await expect(page.getByText('54', { exact: true })).toBeVisible();
  });

  test('cannot exceed 255 characters in the input', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('a'.repeat(300));
    const value = await input.inputValue();
    expect(value.length).toBe(255);
  });
});
