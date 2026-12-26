-- Up Migration
ALTER TABLE users ADD CONSTRAINT users_number_unique UNIQUE (number);

-- Down Migration
ALTER TABLE users DROP CONSTRAINT users_number_unique;