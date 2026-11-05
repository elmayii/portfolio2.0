-- D1 `srperera`, Sprint 02 / Batch 13 (contract sb-03-02): the unused Vault waitlist column becomes the training's waitlist.
-- For a database created before Batch 13 only (schema.sql already has the new name); it fails if run twice.
-- npx wrangler@4 d1 execute srperera --remote --file migrations/0002_waitlist_rename.sql   (from api/)
ALTER TABLE people RENAME COLUMN vault_waitlist_at TO waitlist_at;
