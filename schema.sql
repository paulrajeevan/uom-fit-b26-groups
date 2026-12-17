-- UoM FIT Batch 26 Microcontroller Project (IS1901/IN1901) Group Finder Schema

CREATE TABLE IF NOT EXISTS profiles (
  id TEXT PRIMARY KEY,
  index_no TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('IT_M', 'IT_F', 'ITM_M', 'ITM_F')),
  district TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  skills TEXT DEFAULT '',
  pin_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  profile_id TEXT,
  name TEXT NOT NULL,
  index_no TEXT DEFAULT '',
  role TEXT NOT NULL CHECK(role IN ('IT_M', 'IT_F', 'ITM_M', 'ITM_F')),
  district TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  skills TEXT DEFAULT '',
  note TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'looking' CHECK(status IN ('looking', 'matched', 'archived')),
  matched_group_id TEXT,
  pin_hash TEXT NOT NULL,
  verified_by_rep INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS groups (
  id TEXT PRIMARY KEY,
  profile_id TEXT,
  leader_index_no TEXT DEFAULT '',
  team_name TEXT NOT NULL,
  leader_name TEXT NOT NULL,
  leader_whatsapp TEXT NOT NULL,
  members_json TEXT NOT NULL,
  target_combo TEXT NOT NULL DEFAULT 'AUTO',
  note TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open', 'full', 'submitted', 'archived')),
  pin_hash TEXT NOT NULL,
  verified_by_rep INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reps (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  stream TEXT NOT NULL DEFAULT 'ALL',
  code_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  actor_role TEXT NOT NULL,
  actor_name TEXT NOT NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  details TEXT DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_index_no ON profiles(index_no);
CREATE INDEX IF NOT EXISTS idx_students_profile_id ON students(profile_id);
CREATE INDEX IF NOT EXISTS idx_groups_profile_id ON groups(profile_id);
CREATE INDEX IF NOT EXISTS idx_students_status_role_district ON students(status, role, district);
CREATE INDEX IF NOT EXISTS idx_groups_status ON groups(status);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);

INSERT OR IGNORE INTO settings (key, value) VALUES
  ('announcement', 'Official Rule Update: Groups must have 5 members from at least 3 distinct districts matching Combo A, B, or C. Once full, submit via the Official Google Form!'),
  ('official_form_url', 'https://forms.gle/rF1bxH19BKzWCPiD6'),
  ('official_sheet_url', 'https://docs.google.com/spreadsheets/d/1LygRY5hyvoYGmAEKZdYoGP9ahyx0F54JyNPIJg7tChI/edit?usp=sharing'),
  ('min_districts', '3'),
  ('posting_enabled', 'true'),
  ('registration_enabled', 'false'),
  ('deadline_text', 'December 17, 2026');
