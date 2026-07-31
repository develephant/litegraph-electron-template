# litegraph-nativefier-template

A copy-per-project template that wraps a Litegraph.js canvas (loaded from a CDN) into a Windows desktop app using Electron and electron-builder.

## Quick Start

1. Clone this repository for each new project.
2. Edit `app.config.json` with your project settings.
3. Run:

```bash
npm install
npm run build
```

The packaged app is written to `dist/` as a single portable `.exe`.

## Configuration

Edit `app.config.json` to customize the app:

```json
{
  "appName": "MyLitegraphApp",
  "cdnUrl": "https://cdn.jsdelivr.net/npm/litegraph.js/build/litegraph.min.js",
  "cssUrl": "https://cdn.jsdelivr.net/npm/litegraph.js/css/litegraph.css",
  "width": 1280,
  "height": 800,
  "icon": "assets/icon.ico",
  "outDir": "dist"
}
```

- `appName` — Application title and product name. This also names the built `.exe`.
- `cdnUrl` — URL to the Litegraph JavaScript bundle.
- `cssUrl` — URL to the Litegraph CSS.
- `width` / `height` — Main window size.
- `icon` — Optional path to a Windows `.ico` icon. If the file does not exist, the default Electron icon is used.
- `outDir` — Output directory for the packaged app.

## Build Flow

1. `build.js` reads `app.config.json`.
2. Generates `build/index.html` from `src/index.template.html`, injecting the configured CDN URL, CSS URL, and app name.
3. Copies `src/style.css` into `build/`.
4. Copies `assets/` into `build/` if it exists.
5. Runs `electron-builder --win` to package `main.js`, `app.config.json`, `build/`, and any `assets/` into a portable Windows `.exe` in `dist/`.

## Build Output

For the default configuration the result is `dist\MyLitegraphApp 1.0.0.exe`.
