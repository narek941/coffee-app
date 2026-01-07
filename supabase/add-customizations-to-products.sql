-- Add customization options to all products
-- This script adds default customization options (milk, sugar, extras, etc.) to all products

-- Update all products with comprehensive customization options
UPDATE products
SET customizations = jsonb_build_object(
  'milk', ARRAY['Обычное', 'Обезжиренное', 'Соевое', 'Овсяное', 'Кокосовое']::text[],
  'sugar', ARRAY['Без сахара', '1 ложка', '2 ложки', '3 ложки', 'Стевия']::text[],
  'extras', ARRAY['Ванильный сироп', 'Карамельный сироп', 'Шоколадный сироп', 'Ореховый сироп', 'Корица', 'Какао']::text[],
  'ice_version', true,
  'cheese_foam', true
)
WHERE customizations IS NULL OR customizations = '{}'::jsonb;

-- For coffee products specifically, add more coffee-specific extras
UPDATE products
SET customizations = jsonb_build_object(
  'milk', ARRAY['Обычное', 'Обезжиренное', 'Соевое', 'Овсяное', 'Кокосовое', 'Миндальное']::text[],
  'sugar', ARRAY['Без сахара', '1 ложка', '2 ложки', '3 ложки', 'Стевия', 'Коричневый сахар']::text[],
  'extras', ARRAY['Ванильный сироп', 'Карамельный сироп', 'Шоколадный сироп', 'Ореховый сироп', 'Корица', 'Какао', 'Мускатный орех', 'Кардамон']::text[],
  'ice_version', true,
  'cheese_foam', true
)
WHERE category_name ILIKE '%кофе%' OR category_name ILIKE '%coffee%';

-- For tea products, add tea-specific options
UPDATE products
SET customizations = jsonb_build_object(
  'milk', ARRAY['Обычное', 'Обезжиренное', 'Соевое', 'Овсяное', 'Кокосовое']::text[],
  'sugar', ARRAY['Без сахара', '1 ложка', '2 ложки', '3 ложки', 'Мед', 'Стевия']::text[],
  'extras', ARRAY['Лимон', 'Лайм', 'Имбирь', 'Мята', 'Мед', 'Ванильный сироп', 'Карамельный сироп']::text[],
  'ice_version', true,
  'cheese_foam', false
)
WHERE category_name ILIKE '%чай%' OR category_name ILIKE '%tea%';

-- For food/snacks, remove milk and ice options but keep extras
UPDATE products
SET customizations = jsonb_build_object(
  'milk', ARRAY[]::text[],
  'sugar', ARRAY['Без сахара', '1 ложка', '2 ложки']::text[],
  'extras', ARRAY['Дополнительный сыр', 'Орехи', 'Шоколад', 'Карамель', 'Взбитые сливки']::text[],
  'ice_version', false,
  'cheese_foam', false
)
WHERE category_name ILIKE '%еда%' OR category_name ILIKE '%food%' OR category_name ILIKE '%вафл%' OR category_name ILIKE '%waffle%';

-- Verify the updates
SELECT 
  id,
  name,
  category_name,
  customizations
FROM products
ORDER BY category_name, name
LIMIT 20;

