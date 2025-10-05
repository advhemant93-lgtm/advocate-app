-- users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(200),
  email varchar(200) UNIQUE NOT NULL,
  password varchar(200) NOT NULL,
  role varchar(50) NOT NULL DEFAULT 'associate',
  created_at timestamptz DEFAULT now()
);

-- clients
CREATE TABLE IF NOT EXISTS clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(200) NOT NULL,
  phone varchar(50),
  email varchar(200),
  address text,
  created_at timestamptz DEFAULT now()
);

-- cases
CREATE TABLE IF NOT EXISTS cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES clients(id) ON DELETE CASCADE,
  title varchar(500) NOT NULL,
  type varchar(100),
  stage varchar(100),
  notes text,
  fees_paid numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- fees
CREATE TABLE IF NOT EXISTS fees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES clients(id) ON DELETE SET NULL,
  case_id uuid REFERENCES cases(id) ON DELETE SET NULL,
  title varchar(300),
  amount numeric NOT NULL,
  note text,
  created_at timestamptz DEFAULT now()
);

-- uploads
CREATE TABLE IF NOT EXISTS uploads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key varchar(500) NOT NULL,
  filename varchar(300),
  size bigint,
  content_type varchar(200),
  created_at timestamptz DEFAULT now()
);

-- court_dates (for reminders)
CREATE TABLE IF NOT EXISTS court_dates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid REFERENCES cases(id) ON DELETE CASCADE,
  hearing_date timestamptz NOT NULL,
  notified boolean DEFAULT false,
  note text,
  created_at timestamptz DEFAULT now()
);

-- Optional: extension functions for uuid
CREATE EXTENSION IF NOT EXISTS pgcrypto;
