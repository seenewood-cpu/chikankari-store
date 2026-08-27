-- Seed Orders
INSERT INTO orders (order_id, customer, email, total, status, date, items)
VALUES
  ('NOOR-001', 'Sarah Mitchell', 'sarah@example.com', 285, 'delivered', '2024-12-15', 1),
  ('NOOR-002', 'Fatima Al-Rashid', 'fatima@example.com', 650, 'shipped', '2024-12-18', 1),
  ('NOOR-003', 'Emma Thompson', 'emma@example.com', 420, 'processing', '2024-12-20', 2),
  ('NOOR-004', 'Priya Sharma', 'priya@example.com', 195, 'pending', '2024-12-21', 1),
  ('NOOR-005', 'Aisha Khan', 'aisha@example.com', 380, 'delivered', '2024-12-10', 1)
ON CONFLICT (order_id) DO NOTHING;

-- Seed Settings
INSERT INTO settings (key, value)
VALUES
  ('storeName', '"Noor"'),
  ('storeTagline', '"Authentic Lucknowi Chikankari"'),
  ('storeEmail', '"hello@noorchikankari.com"'),
  ('supportEmail', '"support@noorchikankari.com"'),
  ('defaultCurrency', '"USD"'),
  ('defaultLanguage', '"en"'),
  ('shippingFreeOver', '300'),
  ('returnDays', '14'),
  ('timezone', '"IST"')
ON CONFLICT (key) DO NOTHING;
