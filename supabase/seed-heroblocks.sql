-- Seed realistic heroblocks for coffee shop
-- Delete existing data first (optional)
-- DELETE FROM heroblocks;

INSERT INTO heroblocks (id, title, description, image_url, link_url, link_type, link_target_id, is_active, display_order) VALUES
  ('880e8400-e29b-41d4-a716-446655440001', 'Добро пожаловать', 'Начните день с идеальной чашки кофе', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&h=600&fit=crop', NULL, 'none', NULL, true, 1),
  ('880e8400-e29b-41d4-a716-446655440002', 'Новая коллекция кофе', 'Откройте для себя наши последние смеси', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&h=600&fit=crop', NULL, 'category', '550e8400-e29b-41d4-a716-446655440001', true, 2),
  ('880e8400-e29b-41d4-a716-446655440003', 'Специальное предложение', 'Получите 20% скидку на первый заказ', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=1200&h=600&fit=crop', NULL, 'none', NULL, true, 3),
  ('880e8400-e29b-41d4-a716-446655440004', 'Летнее меню', 'Освежающие напитки для жарких дней', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=1200&h=600&fit=crop', NULL, 'category', '550e8400-e29b-41d4-a716-446655440007', true, 4),
  ('880e8400-e29b-41d4-a716-446655440005', 'Свежая выпечка', 'Ежедневно свежая выпечка из нашей пекарни', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&h=600&fit=crop', NULL, 'category', '550e8400-e29b-41d4-a716-446655440004', true, 5)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url,
  link_url = EXCLUDED.link_url,
  link_type = EXCLUDED.link_type,
  link_target_id = EXCLUDED.link_target_id,
  is_active = EXCLUDED.is_active,
  display_order = EXCLUDED.display_order;

