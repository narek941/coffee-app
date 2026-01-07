# Coffee Shop Mobile App

A React Native Expo app for a coffee shop, built with Supabase backend.

## Features

- 🏠 **Home Screen** - Featured products and categories
- 📱 **Menu** - Browse products by category
- 🛒 **Shopping Cart** - Add items, manage quantities
- ✅ **Checkout** - Place orders with pickup/delivery options
- 👤 **Profile** - User account management
- 📦 **Order History** - View past orders
- 🔐 **Authentication** - Sign in/Sign up with Supabase Auth

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure Supabase:
   - The app is already configured to use the Supabase project from `pet-new`
   - Supabase URL and keys are in `src/lib/supabase.ts`
   - Make sure to run the SQL setup from `pet-new/supabase/setup-tables.sql` in your Supabase dashboard

3. Run the app:
```bash
npm start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- `w` for web

## Project Structure

```
src/
  ├── components/     # Reusable components
  ├── context/       # React contexts (Auth, Cart)
  ├── lib/           # Supabase client and helpers
  ├── screens/       # Screen components
  └── types/         # TypeScript types
```

## Database Schema

The app uses Supabase with the following tables:
- `categories` - Product categories
- `products` - Products/items
- `orders` - Customer orders
- `order_items` - Items in each order
- `user_profiles` - Extended user information

## Next Steps

1. Set up Supabase database (run SQL migrations)
2. Create admin user in Supabase Auth
3. Customize colors and branding
4. Add more features as needed

