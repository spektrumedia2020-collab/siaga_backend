import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({
  connectionString,
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false
});

const migrationsDir = path.resolve('migrations');

const loadMigrations = () => {
  return fs.readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort()
    .map((file) => ({
      name: file,
      sql: fs.readFileSync(path.join(migrationsDir, file), 'utf8')
    }));
};

const ensureMigrationsTable = async (client) => {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id SERIAL PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      applied_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
};

const getAppliedMigrations = async (client) => {
  const result = await client.query('SELECT name FROM schema_migrations ORDER BY name');
  return result.rows.map((row) => row.name);
};

const applyMigration = async (client, migration) => {
  console.log(`Applying ${migration.name}`);
  await client.query(migration.sql);
  await client.query('INSERT INTO schema_migrations(name) VALUES($1)', [migration.name]);
};

const run = async () => {
  const client = await pool.connect();
  try {
    await ensureMigrationsTable(client);
    const applied = await getAppliedMigrations(client);
    const migrations = loadMigrations();
    const pending = migrations.filter((m) => !applied.includes(m.name));

    if (pending.length === 0) {
      console.log('No pending migrations.');
      return;
    }

    for (const migration of pending) {
      await applyMigration(client, migration);
    }

    console.log('Migrations complete.');
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
};

run();
