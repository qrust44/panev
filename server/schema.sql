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

-- Recipes from people: whole recipes, or library recipes changed a lot. gone: 0 shown, 1 rejected by people, 2 taken back.
CREATE TABLE IF NOT EXISTS shared (
  id TEXT PRIMARY KEY,    -- random, made by the server
  who TEXT NOT NULL,      -- the author's random install id (only they can replace or take it back)
  ip TEXT NOT NULL,       -- salted hash, for the daily limit
  body TEXT NOT NULL,     -- the recipe as JSON (names, ingredients, steps)
  ts INTEGER NOT NULL,
  gone INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS shared_gone_ts ON shared (gone, ts);
CREATE INDEX IF NOT EXISTS shared_ip_ts ON shared (ip, ts);
-- "Fine by me" (1) or "don't want it" (-1), one per person per recipe.
CREATE TABLE IF NOT EXISTS judg (
  sid TEXT NOT NULL, ip TEXT NOT NULL, who TEXT NOT NULL, v INTEGER NOT NULL, ts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS judg_sid ON judg (sid);
CREATE INDEX IF NOT EXISTS judg_ip_ts ON judg (ip, ts);

-- Photos from people: someone cooked a library recipe and added a photo of it. Shown to everyone once people approve it.
-- gone: 0 waiting or approved, 1 rejected by people, 2 taken back by its author.
CREATE TABLE IF NOT EXISTS photos (
  id TEXT PRIMARY KEY,    -- random, made by the server
  rid TEXT NOT NULL,      -- library recipe id
  who TEXT NOT NULL,      -- the author's random install id (only they can take it back)
  ip TEXT NOT NULL,       -- salted hash, for the daily limit
  img BLOB NOT NULL,      -- the JPEG as base64 text, made small on the phone (no EXIF: the phone draws it anew)
  ts INTEGER NOT NULL,
  gone INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS photos_gone_ts ON photos (gone, ts);
CREATE INDEX IF NOT EXISTS photos_ip_ts ON photos (ip, ts);
-- "Fits" (1) or "doesn't" (-1), one per person per photo.
CREATE TABLE IF NOT EXISTS pjudg (
  pid TEXT NOT NULL, ip TEXT NOT NULL, who TEXT NOT NULL, v INTEGER NOT NULL, ts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS pjudg_pid ON pjudg (pid);
CREATE INDEX IF NOT EXISTS pjudg_ip_ts ON pjudg (ip, ts);
