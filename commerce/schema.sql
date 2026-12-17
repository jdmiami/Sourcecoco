CREATE TABLE IF NOT EXISTS reservations(
 id TEXT PRIMARY KEY, day TEXT NOT NULL, ends TEXT NOT NULL, slot INTEGER NOT NULL,
 weekday INTEGER NOT NULL, weekly INTEGER NOT NULL, state TEXT NOT NULL, expires INTEGER NOT NULL,
 details TEXT, consent TEXT, authorized INTEGER, customer TEXT, card TEXT, next_bill TEXT,
 created INTEGER NOT NULL, attempt INTEGER DEFAULT 0, canceled INTEGER
);
CREATE INDEX IF NOT EXISTS by_slot ON reservations(weekday,slot,ends,state);
CREATE INDEX IF NOT EXISTS by_bill ON reservations(state,next_bill);
CREATE TABLE IF NOT EXISTS bills(
 id TEXT PRIMARY KEY, reservation TEXT NOT NULL REFERENCES reservations(id), cycle INTEGER NOT NULL,
 amount INTEGER NOT NULL, mode TEXT NOT NULL, status TEXT NOT NULL, created INTEGER NOT NULL,
 sq_order TEXT UNIQUE, payment TEXT UNIQUE, receipt TEXT, paid INTEGER, refund TEXT, notice TEXT,
 UNIQUE(reservation,cycle)
);
CREATE TABLE IF NOT EXISTS stops(
 id TEXT PRIMARY KEY, bill TEXT NOT NULL REFERENCES bills(id), original_day TEXT, day TEXT, slot INTEGER,
 state TEXT NOT NULL DEFAULT 'Paid', jars_returned INTEGER DEFAULT 0, moved_claim TEXT,
 UNIQUE(bill,original_day)
);
CREATE INDEX IF NOT EXISTS by_day ON stops(day,slot);
CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY,kind TEXT NOT NULL,received INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS limits(k TEXT PRIMARY KEY,hits INTEGER,expires INTEGER);
CREATE TABLE IF NOT EXISTS invoice_jobs(
 bill TEXT PRIMARY KEY REFERENCES bills(id),
 invoice TEXT UNIQUE, state TEXT NOT NULL, expires INTEGER NOT NULL, url TEXT
);
