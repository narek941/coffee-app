# Seed Data for Coffee Shop Database

This directory contains SQL scripts to populate your Supabase database with realistic coffee shop data.

## Files Overview

1. **seed-categories.sql** - Creates 7 realistic categories (Coffee, Tea, Desserts, Pastries, Sandwiches, Smoothies, Cold Drinks)
2. **seed-products.sql** - Creates 27 realistic products with:
   - High-quality Unsplash images
   - Multiple sizes with price differences
   - Customization options (milk, sugar, extras)
   - Nutritional information
   - Composition lists
   - Realistic prices in rubles
3. **seed-stories.sql** - Creates 6 promotional stories
4. **seed-heroblocks.sql** - Creates 5 heroblock banners (some linked to categories)
5. **seed-tabs.sql** - Creates 8 category tabs
6. **seed-all-data.sql** - Combined script with sample data (quick start)

## How to Use

### ⚠️ IMPORTANT: Schema Setup First!

**Before running any seed data**, make sure you have:
1. Created the base tables (categories, products, etc.) - see `pet-new/supabase/setup-tables.sql` or your initial schema
2. **Run `products-schema-update.sql`** to add `nutritional_info` and `composition` columns to the products table

### Option 1: Run Individual Scripts (Recommended)

Run the scripts in this order in your Supabase SQL Editor:

1. **`products-schema-update.sql`** - ⚠️ MUST RUN FIRST to add nutritional_info and composition columns
2. `seed-categories.sql` - Creates categories (products depend on categories)
3. `seed-products.sql` - Creates all products
4. `seed-stories.sql` - Creates stories
5. `seed-heroblocks.sql` - Creates heroblocks
6. `seed-tabs.sql` - Creates tabs (depends on categories)

### Option 2: Run Complete Setup Script (Easiest)

Run `complete-setup.sql` - This includes:
- Schema updates (adds nutritional_info and composition columns)
- All categories
- 5 sample products
- Stories, heroblocks, and tabs

**Note:** For all 27 products, run `seed-products.sql` after `complete-setup.sql`.

### Option 3: Run Combined Script (Legacy)

Run `seed-all-data.sql` for a quick start with sample data (includes 5 products, 4 stories, 3 heroblocks, 5 tabs).
**⚠️ Make sure to run `products-schema-update.sql` first!**

## Data Details

### Categories
- ☕ Кофе (Coffee)
- 🍵 Чай (Tea)
- 🍰 Десерты (Desserts)
- 🥐 Выпечка (Pastries)
- 🥪 Сэндвичи (Sandwiches)
- 🥤 Смузи (Smoothies)
- 🧊 Холодные напитки (Cold Drinks)

### Products Include
- **Coffee drinks**: Espresso, Americano, Cappuccino, Latte, Flat White, Raf Coffee, Iced Coffee, etc.
- **Tea drinks**: Black tea, Green tea, Tea with milk, Matcha
- **Desserts**: Cheesecake, Tiramisu, Brownie, Carrot cake
- **Pastries**: Croissant, Cinnamon roll, Muffin
- **Sandwiches**: Club sandwich, Avocado sandwich
- **Smoothies**: Berry smoothie, Banana smoothie
- **Cold drinks**: Lemonade, Mojito

### Features
- All products have realistic Unsplash images
- Multiple size options with price differences
- Customization options (milk types, sugar, extras)
- Complete nutritional information
- Composition lists in Russian
- Featured products marked
- Prices in rubles (₽)

### Images
All images are from Unsplash and are properly sized:
- Product images: 800x800px
- Story images: 800x1200px (portrait)
- Heroblock images: 1200x600px (landscape)

## Notes

- All UUIDs are fixed for consistency
- Scripts use `ON CONFLICT DO UPDATE` to allow re-running safely
- Prices are in rubles (₽)
- All text is in Russian with Armenian translations (name_hy)
- Products are marked as active and some as featured
- Heroblocks can link to categories or products
- Tabs are linked to their respective categories

## Troubleshooting

### Error: column "nutritional_info" does not exist

**Solution:** Run `products-schema-update.sql` FIRST before any seed data, or use `complete-setup.sql` which includes the schema update.

### Foreign key errors:
1. Make sure categories are created first
2. Check that category UUIDs match between files
3. Ensure the products table has the `nutritional_info` and `composition` columns (run `products-schema-update.sql` first)

If images don't load:
- Unsplash images should work, but if you have issues, you can replace URLs with your own image hosting

