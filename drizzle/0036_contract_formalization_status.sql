ALTER TABLE contracts ADD COLUMN formalization_status TEXT NOT NULL DEFAULT 'not_informed';
ALTER TABLE contracts ADD COLUMN formalization_note TEXT;
