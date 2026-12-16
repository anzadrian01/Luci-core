-- Versioned history for knowledge records, including protected identity and permanent instructions.
CREATE TABLE IF NOT EXISTS knowledge_item_revisions (
  revision_id TEXT PRIMARY KEY,
  item_id TEXT,
  slug TEXT NOT NULL,
  revision_number INTEGER NOT NULL,
  operation TEXT NOT NULL CHECK (operation IN ('create','update','delete','restore')),
  state TEXT NOT NULL CHECK (state IN ('pending_approval','active','rejected','superseded')),
  before_json TEXT,
  after_json TEXT,
  change_reason TEXT NOT NULL DEFAULT '',
  created_by TEXT NOT NULL DEFAULT 'luci',
  created_at TEXT NOT NULL,
  reviewed_by TEXT,
  reviewed_at TEXT,
  activated_at TEXT,
  UNIQUE(slug, revision_number)
);
CREATE INDEX IF NOT EXISTS idx_knowledge_revisions_slug ON knowledge_item_revisions(slug, revision_number DESC);
CREATE INDEX IF NOT EXISTS idx_knowledge_revisions_state ON knowledge_item_revisions(state, created_at);
INSERT OR IGNORE INTO knowledge_schema_migrations(version, applied_at)
VALUES ('0002_knowledge_item_revisions', datetime('now'));
