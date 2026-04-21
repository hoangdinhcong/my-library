# Database

NeonDB (Postgres) for The Athenaeum.

## Setup

```bash
# Set connection string
export DATABASE_URL="postgresql://..."

# Create schema
psql $DATABASE_URL -f db/schema.sql

# Seed data
psql $DATABASE_URL -f db/seed.sql
```

## Tables

| Table | Purpose |
|-------|---------|
| `flashcard_progress` | SM-2 spaced repetition state per card |
| `study_sessions` | Review/read/lesson session logs for dashboard stats |
| `api_keys` | BYOK encrypted API keys (OpenAI, Anthropic, Google) |
| `preferences` | Learning preferences and app settings |

## NeonDB Project

- Project: `athenaeum-knowledge-portal`
- Project ID: `dry-meadow-76082064`
- Org: EvoForge
- Database: `neondb`
- Branch: `main`
