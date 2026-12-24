import { neon } from "@neondatabase/serverless";

type Sql = ReturnType<typeof neon>;

let client: Sql | null = null;
let schemaReady: Promise<void> | null = null;

function getClient(): Sql {
  if (client) return client;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not configured");
  client = neon(url);
  return client;
}

async function createSchema(): Promise<void> {
  const sql = getClient();

  await sql`
    CREATE TABLE IF NOT EXISTS donations (
      id bigserial PRIMARY KEY,
      reference text UNIQUE NOT NULL,
      name text NOT NULL,
      email text,
      phone text,
      amount text,
      frequency text NOT NULL DEFAULT 'once',
      designation text NOT NULL DEFAULT 'general',
      method text NOT NULL DEFAULT 'undecided',
      note text,
      locale text NOT NULL DEFAULT 'en',
      status text NOT NULL DEFAULT 'new',
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS volunteers (
      id bigserial PRIMARY KEY,
      reference text UNIQUE NOT NULL,
      role text NOT NULL,
      name text NOT NULL,
      email text,
      phone text,
      city text,
      availability text,
      message text,
      locale text NOT NULL DEFAULT 'en',
      status text NOT NULL DEFAULT 'new',
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS partners (
      id bigserial PRIMARY KEY,
      reference text UNIQUE NOT NULL,
      lane text NOT NULL,
      org text,
      name text NOT NULL,
      email text,
      phone text,
      message text,
      locale text NOT NULL DEFAULT 'en',
      status text NOT NULL DEFAULT 'new',
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  await sql`CREATE INDEX IF NOT EXISTS donations_created_idx ON donations (created_at DESC)`;
  await sql`CREATE INDEX IF NOT EXISTS volunteers_created_idx ON volunteers (created_at DESC)`;
  await sql`CREATE INDEX IF NOT EXISTS partners_created_idx ON partners (created_at DESC)`;
}

/** Returns a ready client, creating the tables on first use. */
export async function db(): Promise<Sql> {
  if (!schemaReady) {
    schemaReady = createSchema().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  await schemaReady;
  return getClient();
}
