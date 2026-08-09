-- Redesign migration: customer dedupe index, pricing rule scope columns,
-- payments table recreation (nullable order_id for orphans), orders.reserved_at,
-- and payment reconciliation indexes.
PRAGMA foreign_keys = ON;

-- Unique index cho customer phone (dedupe)
CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_phone_unique
  ON customers(phone);

-- Thêm cột cho price_rules để liên kết scope
ALTER TABLE price_rules ADD COLUMN product_id TEXT REFERENCES products(id);
ALTER TABLE price_rules ADD COLUMN category_id TEXT REFERENCES product_categories(id);

-- Cho phép payments.order_id NULL (orphan payments)
-- SQLite không hỗ trợ ALTER COLUMN, tạo bảng mới
CREATE TABLE IF NOT EXISTS payments_new (
  id TEXT PRIMARY KEY,
  order_id TEXT REFERENCES orders(id),  -- nullable cho orphan
  method TEXT NOT NULL,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  transaction_ref TEXT,
  proof_url TEXT,
  provider TEXT,
  provider_ref TEXT,
  signature_verified_at TEXT,
  paid_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO payments_new SELECT
  id, order_id, method, amount, status, transaction_ref, proof_url,
  NULL, NULL, NULL, paid_at, created_at
FROM payments;

DROP TABLE payments;
ALTER TABLE payments_new RENAME TO payments;

-- Thêm cột orders.reserved_at
ALTER TABLE orders ADD COLUMN reserved_at TEXT;

-- Index cho payment reconciliation
CREATE INDEX IF NOT EXISTS idx_payments_transaction_ref
  ON payments(transaction_ref);
CREATE INDEX IF NOT EXISTS idx_payments_status
  ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_order_id
  ON payments(order_id);
