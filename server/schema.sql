-- Panev community (Cloudflare D1). One row per change one install made to one library recipe.
CREATE TABLE IF NOT EXISTS votes (
  rid TEXT NOT NULL,      -- library recipe id
  who TEXT NOT NULL,      -- random install id made by the app, nothing else
  ip TEXT NOT NULL,       -- salted SHA-256 of the IP address (12 bytes), one vote per person
  ch TEXT NOT NULL,       -- "-food", "~food:1.5", "+food:unit", or "=" (edited, nothing to share)
  q REAL,                 -- amount of an added ingredient (per the recipe's servings)
  ts INTEGER NOT NULL     -- ms since 1970
);
CREATE INDEX IF NOT EXISTS votes_rid ON votes (rid);
CREATE INDEX IF NOT EXISTS votes_ip_ts ON votes (ip, ts);
CREATE INDEX IF NOT EXISTS votes_ts ON votes (ts);
