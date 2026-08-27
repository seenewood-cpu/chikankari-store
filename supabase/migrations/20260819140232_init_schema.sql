-- ============================================================
-- Noor Chikankari Store — Supabase Schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- 1. Products table
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  compare_at_price NUMERIC(10,2),
  description TEXT DEFAULT '',
  short_description TEXT DEFAULT '',
  images JSONB DEFAULT '[]'::jsonb,
  category TEXT DEFAULT '',
  fabric TEXT DEFAULT '',
  embroidery_style TEXT DEFAULT '',
  hours_of_handwork INTEGER DEFAULT 0,
  colors JSONB DEFAULT '[]'::jsonb,
  sizes JSONB DEFAULT '[]'::jsonb,
  in_stock BOOLEAN DEFAULT true,
  rating NUMERIC(3,2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  is_new BOOLEAN DEFAULT false,
  is_bestseller BOOLEAN DEFAULT false,
  collection TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Collections table
CREATE TABLE IF NOT EXISTS collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  image TEXT DEFAULT '',
  product_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT UNIQUE NOT NULL,
  customer TEXT NOT NULL,
  email TEXT NOT NULL,
  total NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','processing','shipped','delivered')),
  date TEXT DEFAULT '',
  items INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id TEXT NOT NULL,
  author TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT DEFAULT '',
  date TEXT DEFAULT '',
  verified BOOLEAN DEFAULT false,
  image_url TEXT
);

-- 5. Site images table
CREATE TABLE IF NOT EXISTS site_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  key TEXT NOT NULL,
  src TEXT NOT NULL,
  alt TEXT DEFAULT '',
  width INTEGER,
  height INTEGER,
  UNIQUE(category, key)
);

-- 6. Settings table
CREATE TABLE IF NOT EXISTS settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- SEED DATA — Run after creating tables
-- ============================================================

-- Seed Products (6 default products)
INSERT INTO products (id, slug, name, price, compare_at_price, description, short_description, images, category, fabric, embroidery_style, hours_of_handwork, colors, sizes, in_stock, rating, review_count, is_new, is_bestseller, collection)
VALUES
  ('1', 'ethereal-georgette-maxi', 'Ethereal Georgette Maxi', 285, 340,
   'A breathtaking floor-length maxi dress in pure georgette, adorned with intricate Jaali and Tepchi hand embroidery. Each piece takes approximately 45 hours of skilled artisan work. The delicate floral patterns cascade from the bodice to the hem, creating an ethereal silhouette perfect for special occasions.',
   'Pure georgette maxi with Jaali and Tepchi embroidery. 45 hours of handwork.',
   '["/images/product-ethereal.svg"]'::jsonb,
   'Maxi Dress', 'Georgette', 'Jaali', 45,
   '["Ivory", "Dusty Rose", "Sage"]'::jsonb,
   '["XS", "S", "M", "L", "XL"]'::jsonb,
   true, 4.9, 47, true, true, 'everyday-elegance'),

  ('2', 'lucknowi-cotton-a-line', 'Lucknowi Cotton A-Line', 195, NULL,
   'A comfortable yet elegant A-line dress in breathable cotton, featuring classic Murri and Bakhiya embroidery. Perfect for daytime events and casual elegance. Approximately 30 hours of meticulous handwork.',
   'Breathable cotton A-line with Murri and Bakhiya embroidery.',
   '["/images/product-ethereal.svg"]'::jsonb,
   'A-Line Dress', 'Cotton', 'Murri', 30,
   '["White", "Lemon", "Powder Blue"]'::jsonb,
   '["XS", "S", "M", "L", "XL", "XXL"]'::jsonb,
   true, 4.8, 32, false, true, 'everyday-elegance'),

  ('3', 'bridal-chiffon-gown', 'Bridal Chiffon Gown', 650, NULL,
   'A stunning bridal gown in luxurious chiffon, featuring elaborate Jaali, Hool, and Shadow Work embroidery. This masterpiece requires over 120 hours of dedicated artisan craftsmanship, making each piece truly unique.',
   'Luxurious chiffon bridal gown with Jaali, Hool, and Shadow Work.',
   '["/images/collection-bridal.svg"]'::jsonb,
   'Gown', 'Chiffon', 'Shadow Work', 120,
   '["Ivory", "Champagne"]'::jsonb,
   '["XS", "S", "M", "L"]'::jsonb,
   true, 5.0, 18, true, false, 'bridal-chikankari'),

  ('4', 'mulmul-kaftan', 'Mulmul Kaftan', 225, NULL,
   'A relaxed yet refined kaftan in soft mulmul cotton, adorned with delicate Tepchi and Bakhiya embroidery. Ideal for resort wear or elegant lounging. Approximately 35 hours of hand embroidery.',
   'Soft mulmul kaftan with Tepchi and Bakhiya embroidery.',
   '["/images/product-ethereal.svg"]'::jsonb,
   'Kaftan', 'Mulmul', 'Tepchi', 35,
   '["Sand", "Blush", "Sage"]'::jsonb,
   '["S", "M", "L", "XL"]'::jsonb,
   true, 4.7, 24, false, false, 'everyday-elegance'),

  ('5', 'crepe-sharara-set', 'Crepe Sharara Set', 380, NULL,
   'An opulent sharara set in premium crepe, featuring a combination of Jaali and Murri embroidery across the tunic and wide-leg trousers. Approximately 60 hours of skilled handwork per set.',
   'Premium crepe sharara set with Jaali and Murri embroidery.',
   '["/images/product-ethereal.svg"]'::jsonb,
   'Sharara Set', 'Crepe', 'Jaali', 60,
   '["Dusty Rose", "Emerald", "Midnight Blue"]'::jsonb,
   '["XS", "S", "M", "L", "XL"]'::jsonb,
   true, 4.9, 15, true, false, 'bridal-chikankari'),

  ('6', 'cotton-tunic-delicate', 'Delicate Cotton Tunic', 165, NULL,
   'A versatile cotton tunic featuring fine Hool and Tepchi embroidery. Perfect for pairing with trousers or denim. Approximately 25 hours of artisan handwork.',
   'Versatile cotton tunic with Hool and Tepchi embroidery.',
   '["/images/product-ethereal.svg"]'::jsonb,
   'Tunic', 'Cotton', 'Hool', 25,
   '["White", "Ivory", "Lavender"]'::jsonb,
   '["XS", "S", "M", "L", "XL", "XXL"]'::jsonb,
   true, 4.6, 41, false, true, NULL)

ON CONFLICT (id) DO NOTHING;

-- Seed Collections
INSERT INTO collections (slug, name, description, image, product_count)
VALUES
  ('bridal-chikankari', 'Bridal Chikankari',
   'Exquisite hand-embroidered pieces for the modern bride. Each garment is a labor of love, crafted over weeks by master artisans.',
   '/images/collection-bridal.svg', 24),
  ('everyday-elegance', 'Everyday Elegance',
   'Versatile chikankari pieces for daily wear. Light, breathable, and effortlessly beautiful.',
   '/images/collection-everyday.svg', 36)

ON CONFLICT (slug) DO NOTHING;

-- Seed Reviews
INSERT INTO reviews (product_id, author, rating, comment, date, verified)
VALUES
  ('1', 'Sarah M.', 5, 'Absolutely stunning! The embroidery detail is incredible and the georgette drapes beautifully. Worth every penny.', '2024-12-15', true),
  ('1', 'Fatima A.', 5, 'I bought this for my''s wedding and received so many compliments. The craftsmanship is truly exceptional.', '2024-11-28', true),
  ('2', 'Emma R.', 5, 'Perfect for summer events. The cotton is so soft and the embroidery is delicate yet visible. Beautiful piece.', '2024-12-01', true),
  ('3', 'Priya K.', 5, 'My wedding dress was absolutely perfect. The Shadow Work detailing is mesmerizing. Thank you for making my day so special.', '2024-10-20', true);

-- Seed Site Images
INSERT INTO site_images (category, key, src, alt, width, height)
VALUES
  ('hero', 'hero', '/images/hero.svg', 'Noor Chikankari — Handcrafted luxury embroidery from Lucknow', 1400, 900),
  ('craft', 'artisan', '/images/craft-artisan.svg', 'The Art of Chikankari — hand embroidery craftsmanship', 800, 800),
  ('craft', 'process', '/images/craft-artisan.svg', 'Traditional Chikankari embroidery process', 800, 600),
  ('craft', 'fabric', '/images/craft-artisan.svg', 'Fine fabrics with delicate hand embroidery', 800, 600),
  ('collections', 'bridal-chikankari', '/images/collection-bridal.svg', 'Bridal Chikankari collection', 1200, 900),
  ('collections', 'everyday-elegance', '/images/collection-everyday.svg', 'Everyday Elegance collection', 1200, 900),
  ('products', 'ethereal-georgette-maxi.0', '/images/product-ethereal.svg', 'Ethereal Georgette Maxi — flowing floor-length silhouette', NULL, NULL),
  ('products', 'ethereal-georgette-maxi.1', '/images/product-ethereal.svg', 'Ethereal Georgette Maxi — close-up of delicate embroidery detail', NULL, NULL),
  ('products', 'ethereal-georgette-maxi.2', '/images/product-ethereal.svg', 'Ethereal Georgette Maxi — elegant back view', NULL, NULL),
  ('products', 'lucknowi-cotton-a-line.0', '/images/product-ethereal.svg', 'Lucknowi Cotton A-Line — breathable cotton with classic embroidery', NULL, NULL),
  ('products', 'lucknowi-cotton-a-line.1', '/images/product-ethereal.svg', 'Lucknowi Cotton A-Line — detail of hand-stitched patterns', NULL, NULL),
  ('products', 'bridal-chiffon-gown.0', '/images/collection-bridal.svg', 'Bridal Chiffon Gown — flowing bridal silhouette', NULL, NULL),
  ('products', 'bridal-chiffon-gown.1', '/images/collection-bridal.svg', 'Bridal Chiffon Gown — intricate hand embroidery details', NULL, NULL),
  ('products', 'bridal-chiffon-gown.2', '/images/collection-bridal.svg', 'Bridal Chiffon Gown — full-length bridal elegance', NULL, NULL),
  ('products', 'mulmul-kaftan.0', '/images/product-ethereal.svg', 'Mulmul Kaftan — relaxed silhouette with delicate embroidery', NULL, NULL),
  ('products', 'mulmul-kaftan.1', '/images/product-ethereal.svg', 'Mulmul Kaftan — close-up of hand-stitched embroidery', NULL, NULL),
  ('products', 'crepe-sharara-set.0', '/images/product-ethereal.svg', 'Crepe Sharara Set — opulent traditional embroidery', NULL, NULL),
  ('products', 'crepe-sharara-set.1', '/images/product-ethereal.svg', 'Crepe Sharara Set — detailed handwork on flowing trousers', NULL, NULL),
  ('products', 'cotton-tunic-delicate.0', '/images/product-ethereal.svg', 'Delicate Cotton Tunic — versatile embroidered tunic', NULL, NULL),
  ('products', 'cotton-tunic-delicate.1', '/images/product-ethereal.svg', 'Delicate Cotton Tunic — close-up of fine embroidery details', NULL, NULL)
ON CONFLICT (category, key) DO NOTHING;

-- Seed Orders (sample data)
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
  ('storeName', '"Noor"'::jsonb),
  ('storeTagline', '"Authentic Lucknowi Chikankari"'::jsonb),
  ('storeEmail', '"hello@noorchikankari.com"'::jsonb),
  ('supportEmail', '"support@noorchikankari.com"'::jsonb),
  ('defaultCurrency', '"USD"'::jsonb),
  ('defaultLanguage', '"en"'::jsonb),
  ('shippingFreeOver', '300'::jsonb),
  ('returnDays', '14'::jsonb),
  ('timezone', '"IST"'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- Enable RLS on all tables. By default, no one can access
-- the data unless you create policies below.
-- ============================================================

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access to products, collections, reviews
CREATE POLICY "Public can read products" ON products FOR SELECT USING (true);
CREATE POLICY "Public can read collections" ON collections FOR SELECT USING (true);
CREATE POLICY "Public can read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Public can read site_images" ON site_images FOR SELECT USING (true);

-- Allow authenticated users (admin) full access to all tables
CREATE POLICY "Admin full access products" ON products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access collections" ON collections FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access orders" ON orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access reviews" ON reviews FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access site_images" ON site_images FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access settings" ON settings FOR ALL USING (auth.role() = 'authenticated');
