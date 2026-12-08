-- One row per draw ("group") the organizer creates.
CREATE TABLE groups (
  id         TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL
);

-- One row per participant. `token` is the secret in their personal link.
-- `recipient_idx` is the idx (in the same group) of the person they buy for.
CREATE TABLE people (
  group_id      TEXT    NOT NULL REFERENCES groups(id),
  idx           INTEGER NOT NULL,
  name          TEXT    NOT NULL,
  token         TEXT    NOT NULL UNIQUE,
  recipient_idx INTEGER NOT NULL,
  wishlist      TEXT    NOT NULL DEFAULT '',
  PRIMARY KEY (group_id, idx)
);
