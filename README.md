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

The packaged Windows app will be placed in the `dist/` directory.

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

- `appName` — Application title and product name.
- `cdnUrl` — URL to the Litegraph JavaScript bundle.
- `cssUrl` — URL to the Litegraph CSS.
- `width` / `height` — Main window size.
- `icon` — Path to a Windows `.ico` icon.
- `outDir` — Output directory for the packaged app.

## Build Flow

1. `build.js` reads `app.config.json`.
2. Generates `build/index.html` from `src/index.template.html`, injecting the configured CDN URLs.
3. Copies `src/style.css` and `assets/` into `build/`.
4. Runs `electron-builder --win` to package `main.js`, `build/`, and assets into a Windows installer/portable app in `dist/`.
