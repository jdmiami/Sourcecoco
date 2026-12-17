CREATE TABLE IF NOT EXISTS profiles(
 email TEXT PRIMARY KEY, name TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '',
 company TEXT NOT NULL DEFAULT '', address TEXT NOT NULL DEFAULT '', zip TEXT NOT NULL DEFAULT '',
 updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS signins(
 id TEXT PRIMARY KEY, email TEXT NOT NULL, proof TEXT NOT NULL,
 attempts INTEGER NOT NULL DEFAULT 0, expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS login_expiry ON signins(expires);
CREATE TABLE IF NOT EXISTS sessions(
 digest TEXT PRIMARY KEY, email TEXT NOT NULL REFERENCES profiles(email), expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires);
CREATE INDEX IF NOT EXISTS by_checkout_email ON reservations(lower(trim(json_extract(details,'$.email'))));
