-- Seed realistic categories for coffee shop
-- Delete existing data first (optional - comment out if you want to keep existing data)
-- DELETE FROM categories;

-- Insert realistic coffee shop categories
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

