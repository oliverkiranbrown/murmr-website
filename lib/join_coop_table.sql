CREATE TABLE coop_signups (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT,
  phone TEXT,
  motivation TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);