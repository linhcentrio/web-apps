-- Operations modules for contact forms, price update batches, and social post logs.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS contact_requests (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  channel TEXT NOT NULL DEFAULT 'web_form',
  topic TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  assigned_to TEXT REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS price_update_batches (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'draft',
  source TEXT NOT NULL DEFAULT 'manual',
  notes TEXT,
  created_by TEXT REFERENCES users(id),
  approved_by TEXT REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  approved_at TEXT
);

CREATE TABLE IF NOT EXISTS price_update_items (
  id TEXT PRIMARY KEY,
  batch_id TEXT NOT NULL REFERENCES price_update_batches(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  old_cost_price INTEGER NOT NULL DEFAULT 0,
  new_cost_price INTEGER NOT NULL DEFAULT 0,
  old_retail_price INTEGER NOT NULL DEFAULT 0,
  suggested_retail_price INTEGER NOT NULL DEFAULT 0,
  approved_retail_price INTEGER,
  status TEXT NOT NULL DEFAULT 'draft'
);

CREATE TABLE IF NOT EXISTS social_posts (
  id TEXT PRIMARY KEY,
  channel TEXT NOT NULL,
  external_post_id TEXT,
  title TEXT,
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  related_product_id TEXT REFERENCES products(id),
  related_promotion_id TEXT REFERENCES promotions(id),
  created_by TEXT,
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(receiver_phone);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_contact_requests_status ON contact_requests(status);
CREATE INDEX IF NOT EXISTS idx_inventory_product ON inventory_movements(product_id);
