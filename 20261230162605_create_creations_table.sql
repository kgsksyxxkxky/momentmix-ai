/*
# Create creations table for MomentMix AI gallery

1. New Tables
- `creations`: stores saved creations (images and demo videos) for the gallery.
  - `id` (uuid, primary key, default gen_random_uuid())
  - `type` (text, not null): 'image' or 'video'
  - `title` (text, not null): display title of the creation
  - `prompt` (text, nullable): the prompt/instructions used
  - `mode` (text, not null): which studio mode produced it ('text-to-image', 'photo-to-image', 'photo-to-video', 'effect')
  - `image_url` (text, nullable): preview/result image URL
  - `before_url` (text, nullable): original source photo for before/after
  - `video_url` (text, nullable): video result URL (empty in this prototype)
  - `effect_id` (text, nullable): trending effect id if created from an effect
  - `favorite` (boolean, default false)
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `creations`.
- Grant SELECT, INSERT, UPDATE, DELETE to anon + authenticated (no sign-in in this prototype; creations are shared demo data).
- Four separate CRUD policies, all TO anon, authenticated, USING/WITH CHECK (true) since this is an intentionally shared single-tenant demo.
*/

CREATE TABLE IF NOT EXISTS creations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('image','video')),
  title text NOT NULL,
  prompt text,
  mode text NOT NULL DEFAULT 'text-to-image',
  image_url text,
  before_url text,
  video_url text,
  effect_id text,
  favorite boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE creations ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON creations TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view creations" ON creations;
CREATE POLICY "Anyone can view creations" ON creations FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can create creations" ON creations;
CREATE POLICY "Anyone can create creations" ON creations FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can update creations" ON creations;
CREATE POLICY "Anyone can update creations" ON creations FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can delete creations" ON creations;
CREATE POLICY "Anyone can delete creations" ON creations FOR DELETE TO anon, authenticated USING (true);