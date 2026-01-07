-- Update product images to your own coffee cup PNGs with transparent backgrounds.
-- 1) Upload your images (cappuccino / latte / americano) to a Supabase storage bucket,
--    e.g. bucket "product-images", and make them public.
-- 2) Replace the placeholders below (CAPPUCCINO_URL, LATTE_URL, AMERICANO_URL)
--    with the public URLs from Supabase.
-- 3) Run this script in the Supabase SQL editor against your project.

-- Example (replace with your real URLs):
--   https://<YOUR-PROJECT>.supabase.co/storage/v1/object/public/product-images/cappuccino.png

-- Cappuccino
UPDATE products
SET image_url = 'https://<YOUR-PROJECT>.supabase.co/storage/v1/object/public/product-images/cappuccino.png'
WHERE id = '660e8400-e29b-41d4-a716-446655440003'; -- Капучино

-- Latte variants (hot and iced)
UPDATE products
SET image_url = 'https://<YOUR-PROJECT>.supabase.co/storage/v1/object/public/product-images/latte.png'
WHERE id IN (
  '660e8400-e29b-41d4-a716-446655440004', -- Латте
  '660e8400-e29b-41d4-a716-446655440007', -- Латте с сиропом
  '660e8400-e29b-41d4-a716-446655440010'  -- Айс Латте
);

-- Americano / espresso-style base cup
UPDATE products
SET image_url = 'https://<YOUR-PROJECT>.supabase.co/storage/v1/object/public/product-images/americano.png'
WHERE id IN (
  '660e8400-e29b-41d4-a716-446655440001', -- Эспрессо
  '660e8400-e29b-41d4-a716-446655440002', -- Американо
  '660e8400-e29b-41d4-a716-446655440005', -- Флэт Уайт
  '660e8400-e29b-41d4-a716-446655440006', -- Раф кофе
  '660e8400-e29b-41d4-a716-446655440008', -- Карамельный макиато
  '660e8400-e29b-41d4-a716-446655440009'  -- Кофе со льдом
);

-- You can add more UPDATEs for other products (tea, desserts, etc.)
-- by copying their IDs from seed-products.sql and pointing them to
-- additional PNGs you upload (e.g. tea.png, dessert.png).


