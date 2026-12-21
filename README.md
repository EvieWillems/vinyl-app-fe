# Vinyl App (frontend)

A mobile app for keeping track of your vinyl collection. Scan a record's barcode to find it, add it to your collection, browse other collectors on a map, and see what everyone is adding in the feed.

Built with Expo and React Native. The backend it talks to is [nc-vinyl](https://github.com/MarkDaly1993/nc-vinyl).

## Features

- **Feed**: see records other users have added, and tap one to open that user's collection
- **Scan a record**: point the camera at a barcode and pick the matching release
- **Collection**: add records to your own collection and browse it
- **Privacy**: make your own collection public or private
- **Map**: see collectors near you, tap a pin to view their collection
- **Record details**: cover, artist, country, year, genres and tracklist
- **Accounts**: register and log in (the session token is stored securely on the device)

## Tech stack

- [Expo](https://expo.dev) (SDK 58) with [Expo Router](https://docs.expo.dev/router/introduction) (file-based routing)
- React Native 0.88 and React 19, written in TypeScript
- `expo-camera` for barcode scanning
- `expo-secure-store` for the login token
- `react-native-maps` for the map
- `react-hook-form` for the login and register forms
- Jest and React Native Testing Library for tests

## Before you start

You need:

- [Node.js](https://nodejs.org) (current LTS) and npm
- The **[vinyl backend API](https://github.com/MarkDaly1993/nc-vinyl)** set up, seeded and running, and reachable from your phone or emulator. This app is only the frontend and does nothing without it. Follow the backend README first. To reach it from a real phone, start it with `uvicorn main:app --host 0.0.0.0 --port 8000`.
- One of:
  - a phone with the [Expo Go](https://expo.dev/go) app, on the **same Wi-Fi network** as your computer
  - an [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/) or [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)

> The barcode scanner needs a camera, so test scanning on a real phone.

The backend's seed data includes ready-made users. Their emails and passwords are in the backend's `db/data/users.json`, so you can log in without registering.

## Getting started

1. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/EvieWillems/vinyl-app-fe.git
   cd vinyl-app-fe
   npm install
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Open `.env` and set the address of your backend:

   ```
   EXPO_PUBLIC_API_URL=http://YOUR_IP_ADDRESS:8000
   ```

   Which address to use depends on where the app runs:

   | App runs on | Use |
   |---|---|
   | Real phone (Expo Go) | your computer's local IP, e.g. `http://192.168.1.20:8000` |
   | Android emulator | `http://10.0.2.2:8000` |
   | iOS simulator | `http://localhost:8000` |

   `localhost` on a real phone points at the phone itself, not your computer, so use your computer's IP there. Find it with `ipconfig` (Windows) or `ifconfig` (macOS/Linux).

   Do not put a `/` at the end of the address. The app adds `/api/...` itself, so a trailing slash breaks every request. Values starting with `EXPO_PUBLIC_` are built into the app, so never put secrets in them.

4. Start the app:

   ```bash
   npm start
   ```

   Then scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `a` / `i` in the terminal to open an emulator or simulator.

> If you change `.env`, restart with `npx expo start -c` so the new value is picked up.

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Start and open on an Android device or emulator |
| `npm run ios` | Start and open on an iOS simulator |
| `npm run web` | Start the web version (limited, see below) |
| `npm test` | Run the Jest tests |
| `npm run lint` | Lint the code |
| `npx tsc --noEmit` | Type-check |

## Project structure

```
src/
├── app/               Screens and navigation (Expo Router, one file = one route)
│   └── tabs/          Tab screens: feed, scanner, login, register, collection, map
├── components/        Reusable UI (VinylCard, Scanner, Popup, Map, ...)
├── hooks/             Data and state hooks (useRecordList, useLogin, ...)
├── contexts/          React contexts (login, scanner)
├── client/            API calls to the backend
├── Authentication/    Token storage and decoding
└── types/             Shared TypeScript types
__tests__/             Tests
```

## Testing

```bash
npm test
```

## Troubleshooting

- **"Network error, check your connection"**: the app can't reach the backend. Check that:
  - the backend is running, and was started with `--host 0.0.0.0` if you are on a real phone
  - `EXPO_PUBLIC_API_URL` uses your computer's IP (not `localhost`) on a real phone
  - phone and computer are on the same network
  - a firewall isn't blocking the backend's port (8000)
  - `.env` exists and has the variable set. A missing value shows this same message.
- **"problem connecting to API"** after adding a record, registering or changing privacy: the backend was reached but rejected the request. The most common cause is an expired login (tokens last 1 hour), so log in again. Otherwise check the details you entered.
- **Changes to `.env` have no effect**: restart with `npx expo start -c`.
- **Expo Go says the project is incompatible**: the SDK version of the app and of Expo Go must match. Update Expo Go, or run `npx expo install --fix`.
- **Camera doesn't open**: allow the camera permission when asked. Emulators have limited camera support, so use a real phone.
- **Anything else odd**: `npx expo-doctor` checks dependencies and config.

## Limitations

- Web is not fully supported. Secure token storage, the camera and the map are made for iOS and Android.
- A custom Android build (not Expo Go) needs a Google Maps API key for the map.
- The backend address is plain `http://`. That works in Expo Go and development builds, but a standalone build may block it unless you enable cleartext traffic or serve the backend over HTTPS.
- `app.json` does not configure the `expo-camera` plugin, so a custom iOS build needs a camera usage description added before the scanner can ask for permission.

## License

MIT