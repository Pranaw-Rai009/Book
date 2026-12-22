-- Up Migration
CREATE TYPE user_role AS ENUM ('admin', 'client', 'organizer');
CREATE TYPE user_status as ENUM ('enabled', 'disabled');

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    profile_pic TEXT NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    number TEXT NOT NULL CHECK(length(number) BETWEEN 10 AND 12),
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'client',
    status user_status NOT NULL DEFAULT 'enabled',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Down Migration