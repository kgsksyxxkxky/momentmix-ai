/*
# Create effect_favorites table for MomentMix AI viral effects discovery

1. New Tables
- `effect_favorites`: tracks which trending effects a visitor has favourited.
  - `effect_id` (text, primary key): the trending effect's stable id from the app catalog.
  - `created_at` (timestamptz, default now()): when the favourite was added.
2. Security
- Enable RLS on `effect_favorites`.
- Grant SELECT, INSERT, DELETE to anon + authenticated (no sign-in in this prototype).
- Three policies (select / insert / delete), all TO anon, authenticated, USING/WITH CHECK (true)
  since this is an intentionally shared single-tenant demo, same model as the creations table.
- No UPDATE policy: a favourite is either present or absent; the primary key makes upsert idempotent.
*/

CREATE TABLE IF NOT EXISTS effect_favorites (
  effect_id text PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE effect_favorites ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON effect_favorites TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view effect favorites" ON effect_favorites;
CREATE POLICY "Anyone can view effect favorites" ON effect_favorites FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can add effect favorites" ON effect_favorites;
CREATE POLICY "Anyone can add effect favorites" ON effect_favorites FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can remove effect favorites" ON effect_favorites;
CREATE POLICY "Anyone can remove effect favorites" ON effect_favorites FOR DELETE TO anon, authenticated USING (true);