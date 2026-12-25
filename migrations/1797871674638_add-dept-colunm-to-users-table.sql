-- Up Migration
ALTER TABLE users ADD COLUMN dept VARCHAR(50);

-- Down Migration

ALTER TABLE users DROP COLUMN dept;