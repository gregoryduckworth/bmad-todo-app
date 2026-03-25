import type { FullConfig } from '@playwright/test';

/**
 * Clears all todos so E2E tests share a predictable DB state.
 * Requires API on port 3000 (same as docker compose / local server).
 */
async function waitForApi(apiBase: string, maxAttempts = 30): Promise<boolean> {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const r = await fetch(`${apiBase}/api/health`);
      if (r.ok) return true;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  return false;
}

async function globalSetup(_config: FullConfig): Promise<void> {
  const apiBase = process.env.PLAYWRIGHT_API_URL ?? 'http://localhost:3000';
  const ok = await waitForApi(apiBase);
  if (!ok) return;
  try {
    const listRes = await fetch(`${apiBase}/api/todos`);
    if (!listRes.ok) return;
    const todos = (await listRes.json()) as { id: string }[];
    for (const t of todos) {
      await fetch(`${apiBase}/api/todos/${t.id}`, { method: 'DELETE' });
    }
  } catch {
    /* ignore */
  }
}

export default globalSetup;
