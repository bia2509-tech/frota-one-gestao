ALTER TABLE company_users ADD COLUMN password_hash TEXT;
ALTER TABLE company_users ADD COLUMN invite_token_hash TEXT;
ALTER TABLE company_users ADD COLUMN invite_expires_at TEXT;
CREATE TABLE auth_sessions (
  id TEXT PRIMARY KEY NOT NULL,
  company_user_id TEXT NOT NULL REFERENCES company_users(id),
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  revoked_at TEXT
);
CREATE INDEX idx_auth_sessions_user_expiry ON auth_sessions(company_user_id, expires_at);
