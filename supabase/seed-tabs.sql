-- Seed realistic tabs for coffee shop
-- Delete existing data first (optional)
-- DELETE FROM tabs;

-- Note: These tabs will be linked to categories after categories are created
-- The category_id will reference the category UUIDs from seed-categories.sql
INSERT INTO tabs (id, label, category_id, display_order, is_active) VALUES
  ('990e8400-e29b-41d4-a716-446655440001', 'Все', NULL, 0, true),
  ('990e8400-e29b-41d4-a716-446655440002', 'Кофе', '550e8400-e29b-41d4-a716-446655440001', 1, true),
  ('990e8400-e29b-41d4-a716-446655440003', 'Чай', '550e8400-e29b-41d4-a716-446655440002', 2, true),
  ('990e8400-e29b-41d4-a716-446655440004', 'Десерты', '550e8400-e29b-41d4-a716-446655440003', 3, true),
  ('990e8400-e29b-41d4-a716-446655440005', 'Выпечка', '550e8400-e29b-41d4-a716-446655440004', 4, true),
  ('990e8400-e29b-41d4-a716-446655440006', 'Сэндвичи', '550e8400-e29b-41d4-a716-446655440005', 5, true),
  ('990e8400-e29b-41d4-a716-446655440007', 'Смузи', '550e8400-e29b-41d4-a716-446655440006', 6, true),
  ('990e8400-e29b-41d4-a716-446655440008', 'Холодные напитки', '550e8400-e29b-41d4-a716-446655440007', 7, true)
ON CONFLICT (id) DO UPDATE SET
  label = EXCLUDED.label,
  category_id = EXCLUDED.category_id,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active;

