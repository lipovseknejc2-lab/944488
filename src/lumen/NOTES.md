# Lumen: notes

Lumen is an adaptive learning app in one HTML file. It runs offline and installs to the iPhone Home Screen.

- **Live:** https://lipovseknejc2-lab.github.io/944488/lumen/
- **Published folder:** `lumen/` (`index.html`, `sw.js`, `manifest.webmanifest`, icons)
- **Source:** `src/lumen/src/` (JS modules and CSS), `src/lumen/beta-v1.html` (base CSS and head), `src/lumen/rel/` (icons, manifest, service worker)

## Build
- Release (the app only): `sh src/lumen/build_release.sh`, then copy `src/lumen/rel/index.html`, `sw.js`, `manifest.webmanifest` and the icons to `lumen/`.
- Dev (with the iPhone frame and the Workbench test panel): `sh src/lumen/build_dev.sh` writes `src/lumen/dev.html`.
- The release sets `window.LUMEN_RELEASE=true`, which uses the real clock (no Workbench day skipping) and the full screen with no phone frame.

## Saved data (never rename)
- localStorage `lumen_v2`: all progress. `lumen_v2_backup`: a safety copy, written at most once a minute and whenever the app is hidden or closed. If the main copy is unreadable, the backup is loaded.
- `lumen_v2_before_import`, `lumen_v2_before_reset`: copies kept before an import or a reset.
- `lumen_theme`: `light` or `dark`. If it is missing, the theme follows the phone.
- Settings (Compass tab > Customise everything): Theme, Export backup, Import backup, Reset everything (two taps).

## Offline
`lumen/sw.js` gets a fresh page when online and uses the saved copy when offline. It only deletes caches starting with `lumen-`. Raise `CACHE` (`lumen-v1` to `lumen-v2`) on every publish.
