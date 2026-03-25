import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, '..');

export default defineConfig({
  testDir: path.join(__dirname, 'e2e'),
  globalSetup: path.join(__dirname, 'e2e', 'global-setup.ts'),
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 1,
  reporter: [['html', { open: 'never' }], ['list']],
  timeout: 30_000,
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: 'docker compose up --build',
    cwd: repoRoot,
    url: 'http://localhost:5173',
    timeout: 300_000,
    // Reuse dev/proxy stack if 5173 is already up (avoids "port already in use").
    reuseExistingServer: true,
  },
});
