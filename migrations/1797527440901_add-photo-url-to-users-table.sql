-- Up Migration

ALTER TABLE users ADD COLUMN photo_url VARCHAR(255);

-- Down Migration

ALTER TABLE users DROP COLUMN photo_url;