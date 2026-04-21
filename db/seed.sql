-- ================================================
-- ATHENAEUM SEED DATA
-- Run: psql $DATABASE_URL -f db/seed.sql
-- ================================================

-- Clear existing data
TRUNCATE flashcard_progress, study_sessions, preferences RESTART IDENTITY;

-- ------------------------------------------------
-- Flashcard progress: 21 cards across 6 topics
-- Mix of new (no reviews), learning, and mastered cards
-- ------------------------------------------------
INSERT INTO flashcard_progress (topic_slug, card_number, ease, interval, next_review, repetitions, last_quality) VALUES
-- Docker: 5 cards (3 due today, 2 future)
('docker-containerization', 1, 2.5, 1, CURRENT_DATE, 0, NULL),
('docker-containerization', 2, 2.6, 6, CURRENT_DATE, 2, 4),
('docker-containerization', 3, 2.3, 1, CURRENT_DATE, 0, 2),
('docker-containerization', 4, 2.5, 15, CURRENT_DATE + 3, 3, 4),
('docker-containerization', 5, 2.8, 30, CURRENT_DATE + 10, 4, 5),
-- Transformers: 5 cards (4 due, 1 future)
('transformer-architecture', 1, 2.5, 1, CURRENT_DATE, 0, NULL),
('transformer-architecture', 2, 2.5, 1, CURRENT_DATE, 0, NULL),
('transformer-architecture', 3, 2.4, 6, CURRENT_DATE, 2, 3),
('transformer-architecture', 4, 2.5, 1, CURRENT_DATE - 1, 0, 1),
('transformer-architecture', 5, 2.7, 15, CURRENT_DATE + 5, 3, 4),
-- RAG: 3 cards (2 due, 1 tomorrow)
('rag-retrieval-augmented-generation', 1, 2.5, 1, CURRENT_DATE, 0, NULL),
('rag-retrieval-augmented-generation', 2, 2.5, 1, CURRENT_DATE, 0, NULL),
('rag-retrieval-augmented-generation', 3, 2.5, 1, CURRENT_DATE + 1, 0, NULL),
-- Index Fund: 3 cards (1 due, 2 future) — mostly mastered
('index-fund-investing', 1, 2.8, 30, CURRENT_DATE + 7, 5, 5),
('index-fund-investing', 2, 2.7, 15, CURRENT_DATE + 2, 3, 4),
('index-fund-investing', 3, 2.6, 6, CURRENT_DATE, 2, 3),
-- Kubernetes: 3 cards (2 due, 1 tomorrow)
('kubernetes-essentials', 1, 2.5, 1, CURRENT_DATE, 0, NULL),
('kubernetes-essentials', 2, 2.3, 1, CURRENT_DATE, 0, 2),
('kubernetes-essentials', 3, 2.5, 6, CURRENT_DATE + 1, 2, 4),
-- Prompt Engineering: 2 cards (both due)
('prompt-engineering', 1, 2.6, 6, CURRENT_DATE, 2, 4),
('prompt-engineering', 2, 2.5, 1, CURRENT_DATE, 0, NULL);

-- ------------------------------------------------
-- Study sessions: 16 sessions over last 10 days
-- ------------------------------------------------
INSERT INTO study_sessions (session_type, topic_slug, cards_reviewed, accuracy, duration_sec, created_at) VALUES
('review', 'docker-containerization', 5, 0.8, 300, NOW() - INTERVAL '2 hours'),
('review', 'transformer-architecture', 4, 0.75, 240, NOW() - INTERVAL '1 day'),
('read', 'rag-retrieval-augmented-generation', 0, NULL, 600, NOW() - INTERVAL '1 day'),
('review', 'index-fund-investing', 3, 0.9, 180, NOW() - INTERVAL '2 days'),
('lesson', 'kubernetes-essentials', 0, NULL, 900, NOW() - INTERVAL '2 days'),
('review', 'prompt-engineering', 2, 1.0, 120, NOW() - INTERVAL '3 days'),
('review', 'docker-containerization', 5, 0.6, 360, NOW() - INTERVAL '3 days'),
('review', 'transformer-architecture', 3, 0.67, 200, NOW() - INTERVAL '4 days'),
('read', 'index-fund-investing', 0, NULL, 480, NOW() - INTERVAL '5 days'),
('review', 'kubernetes-essentials', 4, 0.5, 280, NOW() - INTERVAL '5 days'),
('review', 'docker-containerization', 5, 0.8, 320, NOW() - INTERVAL '6 days'),
('review', 'rag-retrieval-augmented-generation', 3, 0.67, 200, NOW() - INTERVAL '6 days'),
('review', 'prompt-engineering', 2, 0.5, 150, NOW() - INTERVAL '7 days'),
('lesson', 'transformer-architecture', 0, NULL, 1200, NOW() - INTERVAL '8 days'),
('review', 'index-fund-investing', 3, 1.0, 160, NOW() - INTERVAL '9 days'),
('review', 'docker-containerization', 5, 0.6, 340, NOW() - INTERVAL '10 days');

-- ------------------------------------------------
-- Default preferences
-- ------------------------------------------------
INSERT INTO preferences (key, value) VALUES
('interleaved_review', 'true'),
('active_recall_mode', 'true'),
('progressive_difficulty', 'true'),
('metacognition_prompts', 'true'),
('daily_card_limit', '20'),
('theme', 'dark'),
('language', 'en');
