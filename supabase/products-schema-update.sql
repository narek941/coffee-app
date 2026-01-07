-- Update products table to support nutritional info and composition
-- Run this after the initial products table is created

-- Add nutritional_info column as JSONB
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS nutritional_info JSONB;

-- Add composition column as TEXT array
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS composition TEXT[];

-- Update sizes column to support object format with price differences
-- Note: This assumes sizes was already created as JSONB or TEXT[]
-- If it's TEXT[], you may need to migrate existing data

-- Example of how to update a product with nutritional info:
-- UPDATE products SET 
--   nutritional_info = '{"caffeine": 40, "calories": 395, "proteins": 11.1, "fats": 27.4, "carbs": 22.7}'::jsonb,
--   composition = ARRAY['Молоко коровье', 'Эспрессо', 'Сахар']
-- WHERE id = 'your-product-id';

-- Example of how to update sizes format:
-- UPDATE products SET 
--   sizes = '[
--     {"label": "M", "volume": "350 мл", "price": 395, "price_difference": 0},
--     {"label": "L", "volume": "450 мл", "price": 460, "price_difference": 65}
--   ]'::jsonb
-- WHERE id = 'your-product-id';

-- Add index for nutritional_info if needed
CREATE INDEX IF NOT EXISTS idx_products_nutritional_info ON products USING GIN (nutritional_info);

