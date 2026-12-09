# Mohammad Ihraiz · Portfolio

Three routes, one portfolio:

- `/` — choose the experience.
- `/3d/` — the current woodland tree house, with the complete scrolling journey.
- `/2d/` — the original illustrated portfolio and its study panels.

## Run locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5175/. `npm run build` creates the production site; `npm run preview` serves it at http://127.0.0.1:4175/. `npm run local` starts missing dev/preview servers as hidden processes after checking their identity. Build before starting preview. Port 5174 belongs to an unrelated project in the current environment.

To view without any server, run `npm run build:file` and open `dist-file/index.html` directly in a browser. Each page inlines its scripts, styles, textures and models (the 3D page is about 19 MB), so it works from `file://`.

## Deploy

`.github/workflows/deploy-pages.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `master`. You can also start it by hand from the repository's Actions tab. In the repository settings, under Pages, Source must be set to "GitHub Actions".

## Source map

| Location | Purpose |
| --- | --- |
| `index.html`, `home/` | Lightweight chooser and actual experience previews; no Three.js loading |
| `shared/identity.css` | Shared avatar styling for the chooser and 3D UI |
| `shared/device.js`, `3d/entry.js` | Phone detection; phones get the 2D portfolio and a desktop-only note instead of the 3D house |
| `2d/index.html` | Original content, illustration, styles and interactions |
| `3d/main.js`, `3d/*.css` | House renderer, scrolling, navigation and detail dialogs |
| `3d/house/` | Shared floor plan, camera route, rooms, exterior and furnishings |
| `3d/rooms/collection.js` | Published/prototype collection and its interior geometry |
| `3d/materials/`, `3d/content/`, `3d/assets/` | Used material textures, product data and local artwork |
| `scene-components/` | Reusable content-independent 3D factories |
| `public/models/` | Used embedded-buffer chair/fern models and their textures |
| `public/profile/` | Shared portrait, social image and CV |

The 3D dialogs read portfolio content from `2d/index.html`, so they continue to share the same case-study text. Profile/CV URLs work from both experiences. Generated material reference artwork is retained only where it actually textures the house or a framed painting.

## Verification

```sh
npm test               # preservation, layout/camera and three-route browser checks
npm run test:3d        # house geometry, enclosure, figures and full desktop/portrait tour
npm run test:finishes  # floor joins, wallpaper/ceiling and stair-side enclosure
npm run test:posters   # local images, full-frame coverage and visual captures
npm run test:loading   # styled loading before JavaScript and shared avatar
npm run test:decor     # apertures, fixture mounting and opening forest view
npm run test:original # optional local backup-hash audit
npm run previews      # refresh the chooser's screenshots from the live experiences
```

Browser checks use headless Chromium with GPU enabled, disable downloads, and monitor binary requests. Captures and reports are generated under ignored `test-results/`.

## Working guidance

Project rules for people and every coding agent live in [AGENTS.md](AGENTS.md). Read [the room guide](docs/ROOM_BUILDING_GUIDE.md), [3D implementation notes](3d/README.md), and [component contracts](scene-components/README.md) before changing the house. Artwork credits live under `3d/assets/`; model credits under `public/models/`.

All earlier proof-of-concept pages and their unused assets were removed from this active project. Git checkpoint `464702e` preserves the house immediately before consolidation. The separately preserved original project was not changed. This is local work; nothing has been deployed.
