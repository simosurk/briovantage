import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";

type SqlRunner = {
  query: (text: string, params?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }>;
  exec: (text: string) => Promise<void>;
};

const globalDb = globalThis as unknown as {
  vantagePool?: pg.Pool;
  vantageLocal?: Promise<PGlite>;
  vantageReady?: Promise<void>;
};

function pool() {
  globalDb.vantagePool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
  return globalDb.vantagePool;
}

async function migrationFiles() {
  const directory = path.join(process.cwd(), "migrations");
  const names = await readdir(directory).catch(() => []);
  return names.filter((name) => name.endsWith(".sql")).sort();
}

async function applyMigrations(runner: SqlRunner) {
  await runner.exec(
    "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
  );
  const existing = await runner.query("select name from schema_migrations");
  const done = new Set(existing.rows.map((row) => String(row.name)));
  for (const file of await migrationFiles()) {
    if (done.has(file)) continue;
    const sqlText = await readFile(path.join(process.cwd(), "migrations", file), "utf8");
    await runner.exec("begin");
    try {
      await runner.exec(sqlText);
      await runner.query("insert into schema_migrations (name) values ($1)", [file]);
      await runner.exec("commit");
    } catch (error) {
      await runner.exec("rollback");
      throw error;
    }
  }
}

async function localDb() {
  globalDb.vantageLocal ??= (async () => {
    const directory = path.join(process.cwd(), "data", "pglite");
    await mkdir(directory, { recursive: true });
    const db = new PGlite(directory);
    await db.waitReady;
    await applyMigrations({
      query: async (text, params = []) => {
        const result = await db.query<Record<string, unknown>>(text, params);
        return { rows: result.rows };
      },
      exec: async (text) => {
        await db.exec(text);
      },
    });
    return db;
  })().catch((error: unknown) => {
    globalDb.vantageLocal = undefined;
    throw error;
  });
  return globalDb.vantageLocal;
}

async function prepare() {
  if (databaseUrl !== "") {
    const client = await pool().connect();
    try {
      await client.query("select pg_advisory_lock(7272741)");
      await applyMigrations({
        query: async (text, params = []) => {
          const result = await client.query(text, params);
          return { rows: result.rows as Record<string, unknown>[] };
        },
        exec: async (text) => {
          await client.query(text);
        },
      });
    } finally {
      await client.query("select pg_advisory_unlock(7272741)").catch(() => undefined);
      client.release();
    }
    return;
  }
  await localDb();
}

function ready() {
  globalDb.vantageReady ??= prepare().catch((error: unknown) => {
    globalDb.vantageReady = undefined;
    throw error;
  });
  return globalDb.vantageReady;
}

export async function sql<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
  await ready();
  if (databaseUrl !== "") {
    const result = await pool().query(text, params);
    return result.rows as T[];
  }
  const db = await localDb();
  const result = await db.query<T>(text, params);
  return result.rows;
}
