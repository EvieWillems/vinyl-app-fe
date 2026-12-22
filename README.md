# Vinyl App (frontend)

A mobile app for keeping track of your vinyl collection. Scan a record's barcode to find it, add it to your collection, browse other collectors on a map, and see what people are adding in the feed.

Built with Expo and React Native. The backend it talks to is [nc-vinyl](https://github.com/MarkDaly1993/nc-vinyl).

## Features

- **Feed**: see the 5 latest records added by users with public collections, and tap one to open that user's collection
- **Scan a record**: point the camera at a barcode, see the matching releases and add one
- **Collection**: add records to your own collection and browse it
- **Privacy**: use the "Set Public" switch on the User Record Collection tab. A private collection is hidden from the feed and the map, and others can't open it
- **Map**: see public collectors near your registered address (near Greenwich if you're logged out), tap a pin, then tap its label to view their collection
- **Record details**: tap a scan result to see its cover, artist, country, year, genres and tracklist
- **Accounts**: register and log in (the session token is kept in the device's secure storage)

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
- The **[backend API](https://github.com/MarkDaly1993/nc-vinyl)**, set up, seeded and running. This app does nothing without it (see below)
- One of:
  - an Android phone with [Expo Go](https://expo.dev/go), on the **same Wi-Fi network** as your computer
  - an iPhone with Expo Go, on the same network (see [Using an iPhone](#using-an-iphone))
  - an [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/) or [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)

> The barcode scanner needs a camera, so test scanning on a real phone.

### Setting up the backend

Follow the [backend README](https://github.com/MarkDaly1993/nc-vinyl#readme) to install it and create the database. You'll need Python 3.12 or newer, PostgreSQL and a Discogs API key and secret.

Where it differs from what's below, use these:

- Your `.env.development` file also needs `JWT_SECRET` (the backend README shows how to generate one) and `GEOPYUSERAGENT` (an app name and your email, used to look up addresses)
- Start the server from the backend's root folder with:

  ```bash
  uvicorn main:app --host 0.0.0.0 --port 8000
  ```

  `--host 0.0.0.0` lets a real phone reach it.

The seed data includes ready-made users. Their emails and passwords are in the backend's `db/data/users.json`, so you can log in without registering.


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

   `localhost` on a real phone points at the phone itself, so use your computer's IP there. Find it with `ipconfig` (Windows) or `ifconfig` (macOS/Linux).

   Do not put a `/` at the end of the address. The app adds `/api/...` itself. Values starting with `EXPO_PUBLIC_` are built into the app, so never put secrets in them.

4. Start the app:

   ```bash
   npm start
   ```

   Then scan the QR code with Expo Go (Android) or the Camera app (iPhone), or press `a` / `i` in the terminal to open an emulator or simulator.

> If you change `.env`, restart with `npx expo start -c` so the new value is picked up.

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Start and open on an Android device or emulator |
| `npm run ios` | Start and open on an iOS simulator |
| `npm run web` | Start the web version (limited, see below) |
| `npm test` | Run the Jest tests |
| `npm run lint` | Lint the code (ESLint isn't set up yet, so the first run will offer to set it up) |
| `npx tsc --noEmit` | Type-check |

## Project structure

```
src/
├── app/               Screens and navigation (Expo Router)
│   ├── tabs/          Tab screens: feed, scanner, login, register, collection, map
│   ├── records/       Record details screen
│   └── userCollection.tsx   Another user's collection
├── components/        Reusable UI (VinylCard, Scanner, Popup, Map, ...)
├── hooks/             Data and state hooks (useRecordList, useLogin, ...)
├── contexts/          React contexts and providers (login, scanner)
├── client/            API calls to the backend
├── Authentication/    Token storage and decoding
└── types/             Shared TypeScript types
__tests__/             Tests
```

## Troubleshooting

- **"Network error, check your connection"**, or screens that never load your data: the app can't reach the backend. Check that:
  - the backend is running, and was started with `--host 0.0.0.0` if you are on a real phone
  - `EXPO_PUBLIC_API_URL` uses your computer's IP (not `localhost`) on a real phone
  - phone and computer are on the same network
  - a firewall isn't blocking port 8000
  - `.env` exists and has the variable set
- **Nothing happens when you press Login**: the app doesn't show login errors yet. Check your email and password, and that the backend is reachable.
- **You've been logged out after reopening the app**: your login expired, or the app couldn't reach the backend when it started. Log in again.
- **"Please log in to add the record to your collection"**: you're not logged in, or your login has expired (it lasts 1 hour). The app may still show you as logged in, so go to the User Login tab, press Logout, then log in again.
- **"Couldn't reach the server. Try again."** when adding a record: check the backend is running and reachable. This message also appears if the backend hits an error, so look at its terminal output.
- **Changes to `.env` have no effect**: restart with `npx expo start -c`.
- **Expo Go says the project is incompatible**: this app uses SDK 58, so you need a version of Expo Go that supports it.
- **Camera doesn't open**: tap "grant permission" on the Scan Record tab and allow camera access. Emulators have limited camera support, so use a real phone.
- **Anything else odd**: `npx expo-doctor` checks dependencies and config.

## Limitations

- Web is not fully supported. Secure token storage, the camera and the map are made for iOS and Android.
- A custom Android build (not Expo Go) needs a Google Maps API key for the map.
- The backend address is plain `http://`. That works in Expo Go and development builds, but a standalone build may block it unless you enable cleartext traffic or serve the backend over HTTPS.

## License

MIT
