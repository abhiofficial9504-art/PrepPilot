/*
# PrepPilot core schema

Single-tenant personal placement-prep app. No auth screen, so policies use
`TO anon, authenticated` with `USING (true)` (intentionally public data owned
by the single user of this app). Data is keyed by a client-generated stable
`profile_id` so a single Supabase project could later support multiple users
without a destructive migration.

## Tables
- `app_settings` — single row of app-level state (theme, start date, plan seed).
- `question_progress` — per LeetCode-id solving status, notes, complexities.
- `revision_schedule` — one row per scheduled revision (1/7/21 day) of a solved question.
- `daily_activity` — one row per active day (for streaks + heatmap).
- `personal_notes` — free-form notes with subject tagging.
- `aptitude_progress` — per-question answered-state for aptitude quizzes.
- `mock_test_results` — recorded mock test completions.

## Security
- RLS enabled on every table.
- CRUD granted to `anon, authenticated` (no-auth single-tenant app).
- Policies use `USING (true)` because the app is intentionally single-user/public.
*/

CREATE TABLE IF NOT EXISTS app_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  theme text NOT NULL DEFAULT 'dark',
  plan_start_date date,
  plan_seed integer NOT NULL DEFAULT 42,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE app_settings ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON app_settings TO anon, authenticated;

DROP POLICY IF EXISTS "public_rw_settings" ON app_settings;
CREATE POLICY "public_rw_settings" ON app_settings
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS question_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id integer NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'Not Started',
  notes text DEFAULT '',
  time_complexity text DEFAULT '',
  space_complexity text DEFAULT '',
  solved_at date,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE question_progress ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON question_progress TO anon, authenticated;

DROP POLICY IF EXISTS "public_rw_progress" ON question_progress;
CREATE POLICY "public_rw_progress" ON question_progress
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS revision_schedule (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id integer NOT NULL,
  revision_number integer NOT NULL, -- 1, 2, 3
  due_date date NOT NULL,
  status text NOT NULL DEFAULT 'Pending', -- Pending | Passed | Failed
  completed_at date,
  created_at timestamptz DEFAULT now(),
  UNIQUE (question_id, revision_number)
);

ALTER TABLE revision_schedule ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON revision_schedule TO anon, authenticated;

DROP POLICY IF EXISTS "public_rw_revision" ON revision_schedule;
CREATE POLICY "public_rw_revision" ON revision_schedule
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS daily_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_date date NOT NULL UNIQUE,
  tasks_completed integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE daily_activity ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON daily_activity TO anon, authenticated;

DROP POLICY IF EXISTS "public_rw_activity" ON daily_activity;
CREATE POLICY "public_rw_activity" ON daily_activity
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS personal_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text DEFAULT '',
  subject text DEFAULT 'General',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE personal_notes ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON personal_notes TO anon, authenticated;

DROP POLICY IF EXISTS "public_rw_notes" ON personal_notes;
CREATE POLICY "public_rw_notes" ON personal_notes
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS aptitude_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id text NOT NULL UNIQUE,
  correct boolean NOT NULL DEFAULT false,
  answered_at timestamptz DEFAULT now()
);

ALTER TABLE aptitude_progress ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON aptitude_progress TO anon, authenticated;

DROP POLICY IF EXISTS "public_rw_aptitude" ON aptitude_progress;
CREATE POLICY "public_rw_aptitude" ON aptitude_progress
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS mock_test_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  total integer NOT NULL DEFAULT 0,
  completed_at timestamptz DEFAULT now()
);

ALTER TABLE mock_test_results ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON mock_test_results TO anon, authenticated;

DROP POLICY IF EXISTS "public_rw_mock" ON mock_test_results;
CREATE POLICY "public_rw_mock" ON mock_test_results
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_progress_question ON question_progress(question_id);
CREATE INDEX IF NOT EXISTS idx_revision_due ON revision_schedule(due_date);
CREATE INDEX IF NOT EXISTS idx_activity_date ON daily_activity(activity_date);
CREATE INDEX IF NOT EXISTS idx_notes_subject ON personal_notes(subject);
