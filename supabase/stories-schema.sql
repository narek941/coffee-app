-- Stories table for coffee shop app
CREATE TABLE IF NOT EXISTS stories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  link_url TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_stories_is_active ON stories(is_active);
CREATE INDEX IF NOT EXISTS idx_stories_display_order ON stories(display_order);

-- Enable Row Level Security
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Stories are viewable by everyone
CREATE POLICY "Stories are viewable by everyone" ON stories FOR SELECT USING (is_active = true);

-- Function to update updated_at timestamp
CREATE TRIGGER update_stories_updated_at BEFORE UPDATE ON stories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Seed some example stories
INSERT INTO stories (title, image_url, link_url, is_active, display_order) VALUES
  ('New Coffee Blend', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=1200&fit=crop', NULL, true, 1),
  ('Special Offer', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=1200&fit=crop', NULL, true, 2),
  ('Summer Menu', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&h=1200&fit=crop', NULL, true, 3)
ON CONFLICT DO NOTHING;

