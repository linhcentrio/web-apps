INSERT OR IGNORE INTO product_categories (id, name, slug, sort_order) VALUES
  ('cat-fresh-fruit', 'Trai cay tuoi', 'trai-cay-tuoi', 1),
  ('cat-gift', 'Gio qua', 'gio-qua', 2),
  ('cat-combo', 'Combo gia dinh', 'combo-gia-dinh', 3);

INSERT OR IGNORE INTO products (id, category_id, sku, name, slug, unit, origin, description, cost_price, retail_price, stock_qty, status) VALUES
  ('prod-cam-cao-phong', 'cat-fresh-fruit', 'CAM-CAO-PHONG', 'Cam Cao Phong', 'cam-cao-phong', 'kg', 'Hoa Binh', 'Cam ngot, phu hop ep nuoc va an tuoi.', 28000, 45000, 30, 'active'),
  ('prod-tao-fuji', 'cat-fresh-fruit', 'TAO-FUJI', 'Tao Fuji', 'tao-fuji', 'kg', 'Nhap khau', 'Tao gion ngot, mau dep.', 52000, 79000, 25, 'active'),
  ('prod-combo-gia-dinh', 'cat-combo', 'COMBO-GD-01', 'Combo trai cay gia dinh', 'combo-trai-cay-gia-dinh', 'combo', 'Tong hop', 'Combo dung thu 3-4 nguoi.', 120000, 179000, 12, 'active');

INSERT OR IGNORE INTO price_rules (id, name, margin_percent, handling_fee, waste_percent, rounding_step, is_active) VALUES
  ('rule-default', 'Gia ban le mac dinh', 35, 3000, 5, 1000, 1);

INSERT OR IGNORE INTO shipping_providers (id, name, code, type, is_active) VALUES
  ('ship-internal', 'Shipper noi bo TP Vinh', 'internal-vinh', 'internal', 1),
  ('ship-ghn', 'Giao Hang Nhanh', 'ghn', 'external', 0);
