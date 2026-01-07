# How to Run the Expo App

## Quick Start

1. **Navigate to the app directory:**

   ```bash
   cd coffee-shop-app
   ```

2. **Start Expo:**

   ```bash
   npm start
   ```

3. **Choose how to run:**

### Option A: Using Expo Go App (Recommended for Testing)

1. Install **Expo Go** on your phone:

   - **iOS**: https://apps.apple.com/app/expo-go/id982107779
   - **Android**: https://play.google.com/store/apps/details?id=host.exp.exponent

2. Scan the QR code shown in the terminal:
   - **iOS**: Use the Camera app to scan
   - **Android**: Use the Expo Go app to scan

### Option B: Using iOS Simulator (Mac only)

1. Make sure you have Xcode installed
2. In the Expo terminal, press: **`i`**
3. The app will open in the iOS Simulator

### Option C: Using Android Emulator

1. Make sure you have Android Studio installed and an emulator set up
2. Start an Android emulator
3. In the Expo terminal, press: **`a`**
4. The app will open in the Android emulator

### Option D: Using Web Browser

1. In the Expo terminal, press: **`w`**
2. The app will open in your default web browser

## Troubleshooting

### Can't see the QR code?

- Make sure the terminal window is visible
- Try restarting: `npm start`
- Check if port 8081 is available: `lsof -i :8081`

### Expo Go app can't connect?

- Make sure your phone and computer are on the same WiFi network
- Try using the tunnel option: `npx expo start --tunnel`
- Check firewall settings

### Simulator/Emulator not working?

- **iOS**: Make sure Xcode Command Line Tools are installed: `xcode-select --install`
- **Android**: Make sure Android Studio and an emulator are set up
- Try restarting the simulator/emulator

### Port already in use?

```bash
# Kill the process using port 8081
lsof -ti:8081 | xargs kill -9

# Then restart
npm start
```

## Available Commands

- `npm start` - Start Expo dev server
- `npm run ios` - Start and open iOS simulator
- `npm run android` - Start and open Android emulator
- `npm run web` - Start and open in web browser

## First Time Setup

If you haven't set up the database yet:

1. Go to Supabase Dashboard: https://supabase.com/dashboard/project/yilqzjmgedlbfljlyaok
2. Run the SQL migrations:
   - Go to SQL Editor
   - Run: `pet-new/supabase/setup-tables.sql`
   - Run: `coffee-shop-app/supabase/stories-schema.sql`

## Need Help?

- Check Expo docs: https://docs.expo.dev/
- Check the terminal output for error messages
- Make sure all dependencies are installed: `npm install`
