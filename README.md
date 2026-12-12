# Sadha's — Sports Tournament Management | Android APK Download

Official frontend download portal for the **SADHA'S** Android application (`com.sadhais.player`), built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- Direct Android APK download served from GitHub Releases (`https://github.com/sadhastournament07-dotcom/qr/releases/download/v1.0.1/sadhas-player.apk`)
- Official SADHA'S branding, icons (`public/assets/`), and app screenshots (`public/screenshots/`)
- Application metadata overview (version, APK size, Android compatibility, distribution)
- Key features showcase and step-by-step APK installation instructions
- Interactive Privacy Policy and Contact Support dialogs
- Responsive layout for mobile, tablet, and desktop viewports

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React

## Project Structure

```text
web-panel/
├── public/
│   └── assets/
│       ├── favicon.png
│       ├── icon.png
│       └── logo.png
├── src/
│   ├── components/
│   │   ├── InfoModal.tsx
│   │   └── ScreenshotModal.tsx
│   ├── data/
│   │   └── appData.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the local development server on port `5173`:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173/` in your browser.

## TypeScript Check & Production Build

Run TypeScript verification:
```bash
npx tsc --noEmit
```

Build the production bundle into `dist/`:
```bash
npm run build
```

Preview the production build locally on port `5173`:
```bash
npm run preview
```
