-- Up Migration
ALTER TABLE users
  ADD COLUMN dept   VARCHAR(50)
              CHECK (dept IN ('marketing', 'development', 'deployment_support', 'others')),
  ADD COLUMN phone_number VARCHAR(20),
  ADD COLUMN photo_url    TEXT,
  ADD COLUMN designation  VARCHAR(100);

-- Down Migration

ALTER TABLE users  DROP COLUMN dept, phone_number, photo_url, designation