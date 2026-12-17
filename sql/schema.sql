-- Aspen II Homes leads, self-hosted Postgres. Apply with:
--   psql "$DATABASE_URL" -f sql/schema.sql
CREATE TABLE IF NOT EXISTS leads (
  id            bigserial PRIMARY KEY,
  created_at    timestamptz NOT NULL DEFAULT now(),
  name          text NOT NULL,
  phone         text NOT NULL,
  email         text,
  notes         text,
  interest      text,
  plan          text,
  source        text NOT NULL DEFAULT 'Website',
  origin_domain text,
  raw           jsonb
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_interest_idx ON leads (interest);
