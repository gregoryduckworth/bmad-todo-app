import { expect, type Page } from '@playwright/test';

function isPostCreateTodo(url: string): boolean {
  let pathname: string;
  try {
    pathname = new URL(url).pathname;
  } catch {
    return false;
  }
  return pathname === '/api/todos' || pathname === '/api/todos/';
}

/**
 * Submit a new todo and wait until the server has assigned a real id (POST /api/todos).
 * The UI keeps a temp id until create completes; clicking checkbox/delete before that
 * sends PATCH/DELETE with a temp id and the API returns 404.
 *
 * Match only POST to the collection URL — `includes('/api/todos')` also matches
 * PATCH/DELETE to `/api/todos/:id` and can resolve the wrong response.
 */
export async function submitTodoAndWaitForPersist(page: Page, title: string): Promise<void> {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill(title);
  const responsePromise = page.waitForResponse(
    (r) => isPostCreateTodo(r.url()) && r.request().method() === 'POST',
  );
  await page.getByRole('button', { name: 'Add' }).click();
  const response = await responsePromise;
  expect(response.status(), `POST /api/todos failed: ${response.status()}`).toBe(201);
  const row = page.getByRole('listitem').filter({ hasText: title });
  await expect
    .poll(async () => {
      const id = await row.getAttribute('data-todo-id');
      return id != null && !id.startsWith('temp-');
    })
    .toBe(true);
}