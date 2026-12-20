CREATE TABLE IF NOT EXISTS requests (
 ref TEXT PRIMARY KEY NOT NULL,
 country TEXT NOT NULL CHECK(country IN ('ph','et','bd')),
 kind TEXT NOT NULL CHECK(kind IN ('gclid','wbraid','gbraid','utm')),
 click_id TEXT,
 created_at INTEGER NOT NULL,
 received_at INTEGER,
 event_hash TEXT UNIQUE,
 CHECK((kind='utm')=(click_id IS NULL))
);
CREATE INDEX IF NOT EXISTS by_age ON requests(created_at);
CREATE UNIQUE INDEX IF NOT EXISTS one_lead_per_click ON requests(click_id)
 WHERE kind='gclid' AND received_at IS NOT NULL;
