-- =========================================================
-- MPE Consulting Group — PostgreSQL Initial Schema
-- Run: psql -d mpe_db -f 001_initial_schema.sql
-- Requires: PostgreSQL 15+, pgvector extension
-- =========================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";     -- gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "vector";       -- pgvector for embeddings
CREATE EXTENSION IF NOT EXISTS "pg_trgm";      -- trigram fuzzy search
CREATE EXTENSION IF NOT EXISTS "btree_gin";    -- GIN index support

-- ── Contact Inquiries ──────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(120)  NOT NULL,
  email          VARCHAR(320)  NOT NULL,
  company        VARCHAR(200),
  inquiry_type   VARCHAR(100),
  budget         VARCHAR(50),
  message        TEXT          NOT NULL,
  metadata       JSONB         DEFAULT '{}',
  status         VARCHAR(20)   NOT NULL DEFAULT 'new'
                   CHECK (status IN ('new','in_review','contacted','closed')),
  assigned_to    UUID,
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ,
  deleted_at     TIMESTAMPTZ
);

CREATE INDEX idx_contact_inquiries_email     ON contact_inquiries (email);
CREATE INDEX idx_contact_inquiries_status    ON contact_inquiries (status);
CREATE INDEX idx_contact_inquiries_created   ON contact_inquiries (created_at DESC);
CREATE INDEX idx_contact_inquiries_metadata  ON contact_inquiries USING GIN (metadata);

-- ── CRM Records ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS crm_contacts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name      VARCHAR(100),
  last_name       VARCHAR(100),
  email           VARCHAR(320)  NOT NULL UNIQUE,
  phone           VARCHAR(30),
  company         VARCHAR(200),
  job_title       VARCHAR(200),
  lifecycle_stage VARCHAR(30)   DEFAULT 'lead'
                    CHECK (lifecycle_stage IN ('subscriber','lead','mql','sql','opportunity','customer','evangelist')),
  source          VARCHAR(100),
  tags            TEXT[]        DEFAULT '{}',
  custom_fields   JSONB         DEFAULT '{}',
  external_ids    JSONB         DEFAULT '{}',  -- hubspot_id, salesforce_id, airtable_id
  created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ,
  deleted_at      TIMESTAMPTZ
);

CREATE INDEX idx_crm_contacts_email          ON crm_contacts (email);
CREATE INDEX idx_crm_contacts_lifecycle      ON crm_contacts (lifecycle_stage);
CREATE INDEX idx_crm_contacts_tags           ON crm_contacts USING GIN (tags);
CREATE INDEX idx_crm_contacts_external_ids   ON crm_contacts USING GIN (external_ids);

-- ── Automation Workflows ───────────────────────────────
CREATE TABLE IF NOT EXISTS automation_workflows (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(200)  NOT NULL,
  description    TEXT,
  trigger_type   VARCHAR(30)   NOT NULL
                   CHECK (trigger_type IN ('webhook','cron','manual','event','poll')),
  trigger_config JSONB         NOT NULL DEFAULT '{}',
  status         VARCHAR(20)   NOT NULL DEFAULT 'active'
                   CHECK (status IN ('active','inactive','error','draft')),
  tags           TEXT[]        DEFAULT '{}',
  run_count      INTEGER       NOT NULL DEFAULT 0,
  last_run_at    TIMESTAMPTZ,
  last_error     TEXT,
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ
);

CREATE INDEX idx_workflows_status  ON automation_workflows (status);
CREATE INDEX idx_workflows_tags    ON automation_workflows USING GIN (tags);

-- ── Webhook Events ────────────────────────────────────
CREATE TABLE IF NOT EXISTS webhook_events (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id    UUID          NOT NULL UNIQUE,  -- idempotency key from sender
  event_type  VARCHAR(100)  NOT NULL,
  version     VARCHAR(10)   NOT NULL DEFAULT '1.0',
  source      VARCHAR(100),
  payload     JSONB         NOT NULL,
  signature   VARCHAR(256),
  processed   BOOLEAN       NOT NULL DEFAULT FALSE,
  processed_at TIMESTAMPTZ,
  error       TEXT,
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_webhook_events_type       ON webhook_events (event_type);
CREATE INDEX idx_webhook_events_processed  ON webhook_events (processed, created_at DESC);
CREATE INDEX idx_webhook_events_source     ON webhook_events (source);

-- ── Vector Documents (RAG) ────────────────────────────
CREATE TABLE IF NOT EXISTS document_embeddings (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content        TEXT          NOT NULL,
  source_doc_id  VARCHAR(200)  NOT NULL,
  chunk_index    INTEGER       NOT NULL,
  embedding      vector(1536),             -- OpenAI text-embedding-3-small dimensions
  metadata       JSONB         DEFAULT '{}',
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ,
  UNIQUE (source_doc_id, chunk_index)
);

-- HNSW index for fast approximate nearest-neighbour search
CREATE INDEX idx_doc_embeddings_hnsw ON document_embeddings
  USING hnsw (embedding vector_cosine_ops)
  WITH (m = 16, ef_construction = 64);

CREATE INDEX idx_doc_embeddings_source   ON document_embeddings (source_doc_id);
CREATE INDEX idx_doc_embeddings_metadata ON document_embeddings USING GIN (metadata);

-- ── AI Tool Calls ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS ai_tool_calls (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  call_id     UUID          NOT NULL UNIQUE,
  agent_id    VARCHAR(200),
  tool_name   VARCHAR(200)  NOT NULL,
  arguments   JSONB         NOT NULL DEFAULT '{}',
  result      JSONB,
  status      VARCHAR(20)   NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending','running','success','error','cancelled')),
  error       TEXT,
  duration_ms INTEGER,
  called_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE INDEX idx_tool_calls_tool_name ON ai_tool_calls (tool_name);
CREATE INDEX idx_tool_calls_status    ON ai_tool_calls (status);
CREATE INDEX idx_tool_calls_agent     ON ai_tool_calls (agent_id);

-- ── Helper: updated_at trigger ────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['contact_inquiries','crm_contacts','automation_workflows','document_embeddings','ai_tool_calls']
  LOOP
    EXECUTE format(
      'CREATE TRIGGER trg_%s_updated_at BEFORE UPDATE ON %s FOR EACH ROW EXECUTE FUNCTION set_updated_at()',
      t, t
    );
  END LOOP;
END;
$$;

-- ── Semantic search helper function ───────────────────
CREATE OR REPLACE FUNCTION search_documents(
  query_embedding vector(1536),
  similarity_threshold FLOAT DEFAULT 0.7,
  match_count INT DEFAULT 5
)
RETURNS TABLE (
  id UUID,
  content TEXT,
  source_doc_id VARCHAR,
  chunk_index INT,
  metadata JSONB,
  similarity FLOAT
)
LANGUAGE plpgsql AS $$
BEGIN
  RETURN QUERY
  SELECT
    de.id,
    de.content,
    de.source_doc_id,
    de.chunk_index,
    de.metadata,
    1 - (de.embedding <=> query_embedding) AS similarity
  FROM document_embeddings de
  WHERE 1 - (de.embedding <=> query_embedding) > similarity_threshold
  ORDER BY de.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;
