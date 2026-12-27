-- Up Migration

CREATE TABLE tasks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  assigner_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  priority    VARCHAR(10) NOT NULL DEFAULT 'medium'
              CHECK (priority IN ('high','medium','low')),
  due_date    DATE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at  TIMESTAMPTZ
);

CREATE INDEX idx_tasks_assigner_id ON tasks (assigner_id);

-- Down Migration
DROP TABLE tasks;