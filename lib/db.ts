import { Pool } from "pg";

/**
 * Self-hosted Postgres lead store. One pooled client per server process,
 * reused across requests (and across Next dev reloads).
 */
declare global {
  // eslint-disable-next-line no-var
  var aspenPgPool: Pool | undefined;
}

export function dbPool(): Pool {
  if (!global.aspenPgPool) {
    global.aspenPgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 10_000,
    });
  }
  return global.aspenPgPool;
}

export type LeadRow = {
  name: string;
  phone: string;
  email: string | null;
  notes: string | null;
  interest: string;
  plan: string | null;
  source: string;
  originDomain: string | null;
  raw: Record<string, unknown>;
};

export async function insertLead(row: LeadRow): Promise<void> {
  await dbPool().query(
    `INSERT INTO leads (name, phone, email, notes, interest, plan, source, origin_domain, raw)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      row.name,
      row.phone,
      row.email,
      row.notes,
      row.interest,
      row.plan,
      row.source,
      row.originDomain,
      row.raw,
    ],
  );
}
