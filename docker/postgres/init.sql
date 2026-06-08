-- Extensions required by Smart Balai Kota
-- - btree_gist: enable GIST exclusion constraints used to enforce ruangan booking conflict detection
-- - pg_trgm: trigram search for global search fallback
-- - unaccent: better Indonesian search matching
CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS unaccent;
