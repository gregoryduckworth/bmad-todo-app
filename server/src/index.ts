import app from './app.js';
import { env } from './config/environment.js';
import { checkDatabaseConnection } from './config/database.js';
import { logger } from './utils/logger.js';
import { runMigrations } from './migrations/run.js';

async function start(): Promise<void> {
  try {
    await checkDatabaseConnection();
    await runMigrations();
    app.listen(env.port, () => {
      logger.info(`Server running on port ${env.port}`, { port: env.port, env: env.nodeEnv });
    });
  } catch (err) {
    logger.error('Failed to start server', {
      error: err instanceof Error ? err.message : String(err),
    });
    process.exit(1);
  }
}

start();
