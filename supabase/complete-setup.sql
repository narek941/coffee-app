-- Complete Setup Script for Coffee Shop Database
-- This script includes schema updates and all seed data
-- Run this in your Supabase SQL Editor

-- ============================================
-- STEP 1: Update Products Table Schema
-- ============================================
-- Add nutritional_info column as JSONB
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS nutritional_info JSONB;

-- Add composition column as TEXT array
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS composition TEXT[];

-- Add index for nutritional_info if needed
CREATE INDEX IF NOT EXISTS idx_products_nutritional_info ON products USING GIN (nutritional_info);

-- ============================================
-- STEP 2: CATEGORIES
-- ============================================
INSERT INTO categories (id, name, name_hy, icon, display_order) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Кофе', 'Սրճարան', '☕', 1),
  ('550e8400-e29b-41d4-a716-446655440002', 'Чай', 'Թեյ', '🍵', 2),
  ('550e8400-e29b-41d4-a716-446655440003', 'Десерты', 'Աղանդեր', '🍰', 3),
  ('550e8400-e29b-41d4-a716-446655440004', 'Выпечка', 'Հացաբուլկեղեն', '🥐', 4),
  ('550e8400-e29b-41d4-a716-446655440005', 'Сэндвичи', 'Սենդվիչներ', '🥪', 5),
  ('550e8400-e29b-41d4-a716-446655440006', 'Смузи', 'Սմուզի', '🥤', 6),
  ('550e8400-e29b-41d4-a716-446655440007', 'Холодные напитки', 'Սառը ըմպելիքներ', '🧊', 7)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  name_hy = EXCLUDED.name_hy,
  icon = EXCLUDED.icon,
  display_order = EXCLUDED.display_order;

-- ============================================
-- STEP 3: PRODUCTS (Sample - see seed-products.sql for full list)
-- ============================================
-- Note: This includes a few sample products. For the full 27 products, run seed-products.sql separately

INSERT INTO products (id, name, name_hy, description, price, category_id, category_name, image_url, sizes, customizations, nutritional_info, composition, is_active, is_featured) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Эспрессо', 'Էսպրեսո', 'Классический крепкий кофе', 150, '550e8400-e29b-41d4-a716-446655440001', 'Кофе', 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&h=800&fit=crop', 
   '[]'::jsonb,
   '{"milk": ["Обычное", "Обезжиренное", "Соевое", "Овсяное"], "sugar": ["Без сахара", "1 ложка", "2 ложки", "3 ложки"]}'::jsonb,
   '{"caffeine": 64, "calories": 3, "proteins": 0.1, "fats": 0, "carbs": 0}'::jsonb,
   ARRAY['Эспрессо'],
   true, true),

  ('660e8400-e29b-41d4-a716-446655440002', 'Американо', 'Ամերիկանո', 'Эспрессо с горячей водой', 180, '550e8400-e29b-41d4-a716-446655440001', 'Кофе', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=800&fit=crop',
   '[{"label": "S", "volume": "200 мл", "price": 180, "price_difference": 0}, {"label": "M", "volume": "300 мл", "price": 220, "price_difference": 40}, {"label": "L", "volume": "400 мл", "price": 260, "price_difference": 80}]'::jsonb,
   '{"milk": ["Обычное", "Обезжиренное", "Соевое", "Овсяное"], "sugar": ["Без сахара", "1 ложка", "2 ложки", "3 ложки"]}'::jsonb,
   '{"caffeine": 64, "calories": 5, "proteins": 0.2, "fats": 0, "carbs": 0.5}'::jsonb,
   ARRAY['Эспрессо', 'Горячая вода'],
   true, true),

  ('660e8400-e29b-41d4-a716-446655440003', 'Капучино', 'Կապուչինո', 'Эспрессо с молочной пеной', 320, '550e8400-e29b-41d4-a716-446655440001', 'Кофе', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&h=800&fit=crop',
   '[{"label": "S", "volume": "200 мл", "price": 320, "price_difference": 0}, {"label": "M", "volume": "300 мл", "price": 380, "price_difference": 60}, {"label": "L", "volume": "400 мл", "price": 440, "price_difference": 120}]'::jsonb,
   '{"milk": ["Обычное", "Обезжиренное", "Соевое", "Овсяное"], "sugar": ["Без сахара", "1 ложка", "2 ложки", "3 ложки"]}'::jsonb,
   '{"caffeine": 64, "calories": 120, "proteins": 6, "fats": 4, "carbs": 8}'::jsonb,
   ARRAY['Эспрессо', 'Молоко коровье', 'Молочная пена'],
   true, true),

  ('660e8400-e29b-41d4-a716-446655440004', 'Латте', 'Լատտե', 'Эспрессо с большим количеством молока', 350, '550e8400-e29b-41d4-a716-446655440001', 'Кофе', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=800&fit=crop',
   '[{"label": "S", "volume": "250 мл", "price": 350, "price_difference": 0}, {"label": "M", "volume": "350 мл", "price": 420, "price_difference": 70}, {"label": "L", "volume": "450 мл", "price": 490, "price_difference": 140}]'::jsonb,
   '{"milk": ["Обычное", "Обезжиренное", "Соевое", "Овсяное"], "sugar": ["Без сахара", "1 ложка", "2 ложки", "3 ложки"], "extras": ["Ванильный сироп", "Карамельный сироп", "Кокосовый сироп"]}'::jsonb,
   '{"caffeine": 64, "calories": 180, "proteins": 9, "fats": 6, "carbs": 12}'::jsonb,
   ARRAY['Эспрессо', 'Молоко коровье'],
   true, true),

  ('660e8400-e29b-41d4-a716-446655440005', 'Раф кофе', 'Ռաֆ սրճե', 'Кофе с ванильным сиропом и сливками', 420, '550e8400-e29b-41d4-a716-446655440001', 'Кофе', 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&h=800&fit=crop',
   '[{"label": "M", "volume": "350 мл", "price": 420, "price_difference": 0}, {"label": "L", "volume": "450 мл", "price": 500, "price_difference": 80}]'::jsonb,
   '{"milk": ["Обычное", "Обезжиренное", "Соевое"], "sugar": ["Без сахара", "1 ложка", "2 ложки"]}'::jsonb,
   '{"caffeine": 64, "calories": 280, "proteins": 4, "fats": 18, "carbs": 22}'::jsonb,
   ARRAY['Эспрессо', 'Сливки', 'Ванильный сироп'],
   true, true)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  name_hy = EXCLUDED.name_hy,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  category_id = EXCLUDED.category_id,
  category_name = EXCLUDED.category_name,
  image_url = EXCLUDED.image_url,
  sizes = EXCLUDED.sizes,
  customizations = EXCLUDED.customizations,
  nutritional_info = EXCLUDED.nutritional_info,
  composition = EXCLUDED.composition,
  is_active = EXCLUDED.is_active,
  is_featured = EXCLUDED.is_featured;

-- ============================================
-- STEP 4: STORIES
-- ============================================
INSERT INTO stories (id, title, image_url, link_url, is_active, display_order) VALUES
  ('770e8400-e29b-41d4-a716-446655440001', 'Новинка: Летнее меню', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=1200&fit=crop', NULL, true, 1),
  ('770e8400-e29b-41d4-a716-446655440002', 'Скидка 20% на все', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=1200&fit=crop', NULL, true, 2),
  ('770e8400-e29b-41d4-a716-446655440003', 'Новый сорт кофе', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=1200&fit=crop', NULL, true, 3),
  ('770e8400-e29b-41d4-a716-446655440004', 'Десерт дня', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=1200&fit=crop', NULL, true, 4)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  image_url = EXCLUDED.image_url,
  link_url = EXCLUDED.link_url,
  is_active = EXCLUDED.is_active,
  display_order = EXCLUDED.display_order;

-- ============================================
-- STEP 5: HEROBLOCKS
-- ============================================
INSERT INTO heroblocks (id, title, description, image_url, link_url, link_type, link_target_id, is_active, display_order) VALUES
  ('880e8400-e29b-41d4-a716-446655440001', 'Добро пожаловать', 'Начните день с идеальной чашки кофе', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&h=600&fit=crop', NULL, 'none', NULL, true, 1),
  ('880e8400-e29b-41d4-a716-446655440002', 'Новая коллекция кофе', 'Откройте для себя наши последние смеси', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&h=600&fit=crop', NULL, 'category', '550e8400-e29b-41d4-a716-446655440001', true, 2),
  ('880e8400-e29b-41d4-a716-446655440003', 'Специальное предложение', 'Получите 20% скидку на первый заказ', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=1200&h=600&fit=crop', NULL, 'none', NULL, true, 3)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url,
  link_url = EXCLUDED.link_url,
  link_type = EXCLUDED.link_type,
  link_target_id = EXCLUDED.link_target_id,
  is_active = EXCLUDED.is_active,
  display_order = EXCLUDED.display_order;

-- ============================================
-- STEP 6: TABS
-- ============================================
INSERT INTO tabs (id, label, category_id, display_order, is_active) VALUES
  ('990e8400-e29b-41d4-a716-446655440001', 'Все', NULL, 0, true),
  ('990e8400-e29b-41d4-a716-446655440002', 'Кофе', '550e8400-e29b-41d4-a716-446655440001', 1, true),
  ('990e8400-e29b-41d4-a716-446655440003', 'Чай', '550e8400-e29b-41d4-a716-446655440002', 2, true),
  ('990e8400-e29b-41d4-a716-446655440004', 'Десерты', '550e8400-e29b-41d4-a716-446655440003', 3, true),
  ('990e8400-e29b-41d4-a716-446655440005', 'Выпечка', '550e8400-e29b-41d4-a716-446655440004', 4, true)
ON CONFLICT (id) DO UPDATE SET
  label = EXCLUDED.label,
  category_id = EXCLUDED.category_id,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active;

-- ============================================
-- DONE! 
-- ============================================
-- You now have:
-- - 7 categories
-- - 5 sample products (run seed-products.sql for all 27 products)
-- - 4 stories
-- - 3 heroblocks
-- - 5 tabs

