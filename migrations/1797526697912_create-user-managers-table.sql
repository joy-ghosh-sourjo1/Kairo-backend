-- Up Migration

CREATE TABLE user_managers (
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  manager_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  is_primary  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, manager_id),
  CHECK (user_id <> manager_id)
);

CREATE UNIQUE INDEX idx_one_primary_per_user
  ON user_managers (user_id)
  WHERE is_primary = TRUE;



-- Down Migration

DROP TABLE user_managers;