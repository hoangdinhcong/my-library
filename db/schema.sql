-- ================================================
-- ATHENAEUM DATABASE SCHEMA
-- Run: psql $DATABASE_URL -f db/schema.sql
-- ================================================

-- Drop existing tables (for clean re-creation)
DROP TABLE IF EXISTS flashcard_progress CASCADE;
DROP TABLE IF EXISTS study_sessions CASCADE;
DROP TABLE IF EXISTS api_keys CASCADE;
DROP TABLE IF EXISTS preferences CASCADE;

-- Flashcard review progress (SM-2 state per card)
CREATE TABLE flashcard_progress (
  id            SERIAL PRIMARY KEY,
  topic_slug    TEXT NOT NULL,
  card_number   INT NOT NULL,
  ease          FLOAT DEFAULT 2.5,
  interval      INT DEFAULT 1,
  next_review   DATE DEFAULT CURRENT_DATE,
  repetitions   INT DEFAULT 0,
  last_quality  INT,
  updated_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(topic_slug, card_number)
);

-- Study sessions for dashboard stats
CREATE TABLE study_sessions (
  id             SERIAL PRIMARY KEY,
  session_type   TEXT NOT NULL CHECK (session_type IN ('review', 'read', 'lesson', 'teach-back')),
  topic_slug     TEXT,
  cards_reviewed INT DEFAULT 0,
  accuracy       FLOAT,
  duration_sec   INT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- BYOK API key storage (encrypted)
CREATE TABLE api_keys (
  id             SERIAL PRIMARY KEY,
  provider       TEXT NOT NULL CHECK (provider IN ('openai', 'anthropic', 'google')),
  encrypted_key  TEXT NOT NULL,
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(provider)
);

-- Learning preferences
CREATE TABLE preferences (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Indexes
CREATE INDEX idx_flashcard_next_review ON flashcard_progress(next_review);
CREATE INDEX idx_flashcard_topic ON flashcard_progress(topic_slug);
CREATE INDEX idx_sessions_created ON study_sessions(created_at);
CREATE INDEX idx_sessions_topic ON study_sessions(topic_slug);
