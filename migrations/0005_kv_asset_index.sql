-- Index table tracking Workers KV certificate PDFs, PNGs, QRs, and custom templates
CREATE TABLE IF NOT EXISTS asset_index (
  asset_key TEXT PRIMARY KEY,
  content_type TEXT NOT NULL,
  byte_size INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
