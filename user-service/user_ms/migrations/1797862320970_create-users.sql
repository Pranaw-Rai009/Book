-- Up Migration
CREATE TYPE user_role AS ENUM ('admin', 'client', 'organizer');
CREATE TYPE user_status as ENUM ('enabled', 'disabled');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    profile_pic TEXT,
    email VARCHAR(255) NOT NULL UNIQUE,
    number TEXT NOT NULL CHECK(length(number) BETWEEN 10 AND 15),
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'client',
    status user_status NOT NULL DEFAULT 'enabled',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);


-- Down Migration
DROP TABLE users;
DROP TYPE user_status;
DROP TYPE user_role;