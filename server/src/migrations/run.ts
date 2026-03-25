import { pool } from '../config/database.js';
import { logger } from '../utils/logger.js';

export async function runMigrations(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        applied_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    const applied = await client.query('SELECT version FROM schema_migrations ORDER BY version');
    const appliedVersions = new Set(applied.rows.map((r: { version: number }) => r.version));

    const migrations = getMigrations();

    for (const migration of migrations) {
      if (appliedVersions.has(migration.version)) continue;

      logger.info(`Running migration ${migration.version}: ${migration.name}`);
      await client.query('BEGIN');
      try {
        await client.query(migration.up);
        await client.query(
          'INSERT INTO schema_migrations (version, name) VALUES ($1, $2)',
          [migration.version, migration.name],
        );
        await client.query('COMMIT');
        logger.info(`Migration ${migration.version} applied successfully`);
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      }
    }
  } finally {
    client.release();
  }
}

interface Migration {
  version: number;
  name: string;
  up: string;
}

function getMigrations(): Migration[] {
  return [
    {
      version: 1,
      name: 'create-todos-table',
      up: `
        CREATE EXTENSION IF NOT EXISTS "pgcrypto";
        CREATE TABLE todos (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          title VARCHAR(255) NOT NULL,
          completed BOOLEAN NOT NULL DEFAULT false,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `,
    },
  ];
}
