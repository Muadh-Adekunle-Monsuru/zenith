# ✈️ Zenith

Zenith is a premium React Native application built with Expo that brings the skies to your fingertips. It actively tracks live flight schedules based on your geographic location to determine which aircraft are currently flying overhead. 

With a beautiful, modern aesthetic, Zenith securely fetches live data from Aviationstack, smartly caches it to conserve API limits, and uses a custom Overhead Algorithm to paint a real-time picture of the airspace above you.

## ✨ Features
- **Smart Location Onboarding:** Automatically detects your closest airport hub using your device's coordinates via `expo-location` and the Haversine formula.
- **Overhead Algorithm:** Locally calculates and estimates the likeliest flight currently overhead based on cached live schedules.
- **Recent Passages:** Intelligently tracks and filters recently landed flights so you can see exactly who just touched down.
- **Efficient Caching:** Built-in 7-hour rate-limiting engine powered by `AsyncStorage` to ensure you never burn through your API limits unnecessarily.
- **Native Interactions:** Smooth pull-to-refresh functionality with integrated haptic feedback (`expo-haptics`) to force-sync the skies on demand.
- **Beautiful UI:** A visually stunning interface featuring dynamic greetings, blurred aura backgrounds, and 12-hour formatted localized time.

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have Node.js installed on your machine. You will also need the [Expo Go](https://expo.dev/go) app on your iOS or Android device if you want to run it physically.

### 2. Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### 3. Environment Variables
Zenith requires an [Aviationstack API](https://aviationstack.com/) key to fetch live flight data.
Create a `.env` file in the root of your project and add your access key:

```env
EXPO_PUBLIC_AVIATIONSTACK_API_KEY=your_aviationstack_api_key_here
```

### 4. Running the App
Start the Metro bundler:
```bash
npm run start
```
- Open the **Expo Go** app on your phone and scan the QR code that appears in your terminal.
- Alternatively, press `a` to open in an Android Emulator, or `i` for an iOS Simulator.

---
*Built with [Expo](https://expo.dev), NativeWind, and ❤️.*
