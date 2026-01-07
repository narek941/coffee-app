-- Heroblocks table for coffee shop app
-- Heroblocks are large banner images displayed at the top of the home screen

CREATE TABLE IF NOT EXISTS heroblocks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  link_url TEXT,
  link_type TEXT DEFAULT 'none' CHECK (link_type IN ('none', 'product', 'category', 'url')),
  link_target_id UUID, -- Product ID, Category ID, or null for URL
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_heroblocks_is_active ON heroblocks(is_active);
CREATE INDEX IF NOT EXISTS idx_heroblocks_display_order ON heroblocks(display_order);

-- Enable Row Level Security
ALTER TABLE heroblocks ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Heroblocks are viewable by everyone
CREATE POLICY "Heroblocks are viewable by everyone" ON heroblocks FOR SELECT USING (is_active = true);

-- Function to update updated_at timestamp
CREATE TRIGGER update_heroblocks_updated_at BEFORE UPDATE ON heroblocks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Seed some example heroblocks
INSERT INTO heroblocks (title, description, image_url, link_url, is_active, display_order) VALUES
  ('Welcome to Coffee Shop', 'Start your day with the perfect cup', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&h=600&fit=crop', NULL, true, 1),
  ('New Coffee Collection', 'Discover our latest blends', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&h=600&fit=crop', NULL, true, 2),
  ('Special Offer', 'Get 20% off on your first order', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=1200&h=600&fit=crop', NULL, true, 3)
ON CONFLICT DO NOTHING;

