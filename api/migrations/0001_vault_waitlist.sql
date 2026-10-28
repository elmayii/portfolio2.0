-- D1 `srperera`, Sprint 02 / Batch 09 (contract sb-01-01): the Vault waitlist date on people.
-- For a database created before Batch 09 only (schema.sql already has the column); it fails if run twice.
-- npx wrangler@4 d1 execute srperera --remote --file migrations/0001_vault_waitlist.sql   (from api/)
ALTER TABLE people ADD COLUMN vault_waitlist_at TEXT;
