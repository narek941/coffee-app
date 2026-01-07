-- Tabs table for coffee shop app
-- Tabs are used to filter content on the home screen (like "All", "Coffee", "Tea", etc.)

CREATE TABLE IF NOT EXISTS tabs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  label TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_tabs_is_active ON tabs(is_active);
CREATE INDEX IF NOT EXISTS idx_tabs_display_order ON tabs(display_order);
CREATE INDEX IF NOT EXISTS idx_tabs_category_id ON tabs(category_id);

-- Enable Row Level Security
ALTER TABLE tabs ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Tabs are viewable by everyone
CREATE POLICY "Tabs are viewable by everyone" ON tabs FOR SELECT USING (is_active = true);

-- Function to update updated_at timestamp
CREATE TRIGGER update_tabs_updated_at BEFORE UPDATE ON tabs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Seed some example tabs
-- First, get category IDs (these will be set after categories are created)
-- For now, we'll create tabs without category_id (showing all products)
INSERT INTO tabs (label, display_order, is_active) VALUES
  ('All', 0, true),
  ('Coffee', 1, true),
  ('Tea', 2, true),
  ('Pastries', 3, true)
ON CONFLICT DO NOTHING;

