-- Up Migration
ALTER TABLE users ADD COLUMN phone_number VARCHAR(15) NULL;
-- Down Migration
ALTER TABLE users DROP COLUMN phone_number;