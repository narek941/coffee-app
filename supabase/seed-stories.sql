-- Seed realistic stories for coffee shop
-- Delete existing data first (optional)
-- DELETE FROM stories;

INSERT INTO stories (id, title, image_url, link_url, is_active, display_order) VALUES
  ('770e8400-e29b-41d4-a716-446655440001', 'Новинка: Летнее меню', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=1200&fit=crop', NULL, true, 1),
  ('770e8400-e29b-41d4-a716-446655440002', 'Скидка 20% на все', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=1200&fit=crop', NULL, true, 2),
  ('770e8400-e29b-41d4-a716-446655440003', 'Новый сорт кофе', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=1200&fit=crop', NULL, true, 3),
  ('770e8400-e29b-41d4-a716-446655440004', 'Десерт дня', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=1200&fit=crop', NULL, true, 4),
  ('770e8400-e29b-41d4-a716-446655440005', 'Бесплатная доставка', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&h=1200&fit=crop', NULL, true, 5),
  ('770e8400-e29b-41d4-a716-446655440006', 'Выходные скидки', 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&h=1200&fit=crop', NULL, true, 6)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  image_url = EXCLUDED.image_url,
  link_url = EXCLUDED.link_url,
  is_active = EXCLUDED.is_active,
  display_order = EXCLUDED.display_order;

