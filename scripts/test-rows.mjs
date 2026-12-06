import { mkdir } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const command = process.argv[2];
if (command !== "insert" && command !== "delete") {
  console.error("Usage: node scripts/test-rows.mjs insert|delete");
  process.exit(1);
}

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";

async function run(query) {
  if (databaseUrl !== "") {
    const client = new pg.Client({ connectionString: databaseUrl });
    await client.connect();
    try {
      await query((text, params = []) => client.query(text, params));
    } finally {
      await client.end();
    }
    return;
  }

  const directory = path.join(process.cwd(), "data", "pglite");
  await mkdir(directory, { recursive: true });
  const db = new PGlite(directory);
  await db.waitReady;
  try {
    await query((text, params = []) => db.query(text, params));
  } finally {
    await db.close();
  }
}

await run(async (sql) => {
  if (command === "delete") {
    await sql("delete from brands where id = $1", ["test-brand-delete-me"]);
    await sql("delete from creators where id = $1", ["test-creator-delete-me"]);
    console.log("test-rows: deleted the labeled rows");
    return;
  }

  await sql(
    `insert into brands (id, name, email, company, budget, goals, source)
     values ($1, $2, $3, $4, $5, $6, $7)
     on conflict (id) do nothing`,
    [
      "test-brand-delete-me",
      "TEST brand — delete me",
      "test-brand@example.com",
      "TEST",
      "Not sure yet",
      "Labeled test row. Delete after you confirm the desk.",
      "readme",
    ],
  );
  await sql(
    `insert into creators (id, name, email, platform, audience_size, topics, source)
     values ($1, $2, $3, $4, $5, $6, $7)
     on conflict (id) do nothing`,
    [
      "test-creator-delete-me",
      "TEST creator — delete me",
      "test-creator@example.com",
      "YouTube",
      "Under 10,000",
      "Labeled test row.",
      "readme",
    ],
  );
  console.log("test-rows: inserted the labeled rows");
});
