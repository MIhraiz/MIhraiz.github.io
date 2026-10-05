# Canopy v2 ? independent local version

[Open v2](http://127.0.0.1:5174/house-study/) ? [Preserved original](http://127.0.0.1:5173/house-study/)

See [v2 setup and isolation](docs/canopy-v2/README.md), [house design](house-study/README.md), and [approved plan](docs/canopy-v2/PLAN.md). Run `npm run local`, `npm run build`, then `npm test`.

---

# Mohammad Ihraiz · Portfolio

![Mohammad Ihraiz — Mobile, Backend, Full-Stack](banner.png)

A single-page portfolio site for Mohammad Ihraiz — mobile, backend, and full-stack engineer.

## About

Crafting robust solutions with clarity and purpose. The site covers:

- **About** — a quick intro
- **Shipped** — products out in the world
- **Mobile** — Android & Kotlin Multiplatform work
- **Backend** — services and infrastructure
- **Freelance** — solo-built products
- **Games** — game development side projects
- **Contact** — ways to get in touch

## Tech

### Connected 3D house

Open **http://127.0.0.1:5173/house-study/** for the modeled stream and footbridge, woodland garden, inhabited tree, continuously opening front door, door-mounted welcome certificate, collection room, mobile workshop and shared systems cellar in one connected scene. Generated artwork guides the look; doors and a future stair reservation follow a consistent 3D plan. See the [house study notes](house-study/README.md). `npm run test:house` checks the connected journey and targeted structural joins. This is local work; nothing has been deployed.

### One-room reconstruction study

Read the [living room-building guide](docs/ROOM_BUILDING_GUIDE.md) for the lessons, design decisions, geometry rules, validation workflow and open issues carried forward to other rooms. [Project instructions](AGENTS.md) require it to stay synchronized with ongoing work.

Open **http://127.0.0.1:5173/room-study/**. This separate study rebuilds the approved product-room composition: the framed arch and adjoining nook, deep product cabinet, smaller Taking Shape wall shelf, inset cupboard doors, window, woven chairs, plants, books, lamps and rug.

Scroll through three short stops: **The room**, **Out in the world**, and **Taking shape**. **Look around** enables bounded 3D orbiting. **Compare artwork** shows the approved image explicitly for comparison, then returns to the 3D view. The scene itself uses geometry; selected wood surface details are UV-mapped from the approved image. This is an image-guided reconstruction with interpreted hidden surfaces, not a recovered scan.

The room now uses [reusable scene components](scene-components/README.md) for furniture, model assets, backed nameplates, devices, display cabinets, wall shelves, props, arches and windows. Labels use actual shelf mounting surfaces and high-contrast text; the upholstered chair instances share one cached embedded model. `npm run test:components` checks label visibility and frame stability, component reuse and cleanup.

The page has no download/export action. See [room study notes](room-study/README.md).

### Cinematic v2 — connected 3D house

Open **http://127.0.0.1:5173/cinematic-v2/**. This version contains an actual connected Three.js scene, with modeled rooms, a hinged door, both floors, furniture and a spiral stair. Scroll to move along the camera path, or select **Explore freely** and use WASD / arrow keys to walk and drag to look around. On touch screens, use the on-screen direction buttons in exploration mode. Room buttons follow the same route; details open separately.

The existing artwork at `/cinematic/` remains available for comparison. V2 is a modeled interpretation of those references with detailed CC0 furnishings and PBR surfaces. **It is not an automatic image-to-3D reconstruction, and its visual fidelity does not yet match the generated artwork.** A single view does not provide hidden geometry or a consistent floor plan; those parts are modeled independently.

**Detail: light** turns off ambient-occlusion postprocessing for slower devices. **Motion off** pauses ambient effects. Reduced-motion preferences are respected. The model, textures, original product logos, fonts and case-study text load locally. The earlier model-download action and export test have been removed; viewing the house does not trigger downloads.

`npm run local` starts the development and build-preview servers in the background without opening console windows. `npm run build` prepares the preview; `npm run test:v2` checks all rooms, the camera path, door opening, picking, details, free movement, responsive layouts and absence of downloads. See [v2 production notes](cinematic-v2/README.md) for the asset sources and remaining limitations.

### Full-house cinematic tour

Open **http://127.0.0.1:5173/cinematic/** after `npm run dev`.

Nine complete scenes cover the exterior vegetable garden, welcome certificate, product collection, mobile studio, full-stack workshop, stairs, backend workshop, gaming room and hearth. Scroll, use the room index, or play the 54-second tour. Click the room action or a device display for the original portfolio details. Product logos are genuine local assets; readable display content is added separately from the room artwork.

The built-in GPT image generator produced the room artwork at 1672 × 941 (the exterior is 1672 × 940). With the user's approval, FSRCNN neural super-resolution was used to create **upscaled 3840 × 2160 masters**. These are explicitly labelled as upscaled, not native 4K. The masters and compressed browser assets are in `cinematic/assets/production/`; measured dimensions, source hashes and model provenance are in `cinematic/production/room-manifest.json`. See the [production notes and prompt specifications](cinematic/production/PRODUCTION.md).

The current experience keeps each full image intact, with a subtle drift and 680 ms focus transitions. The incoming room is decoded and placed underneath the outgoing one before fading, preserving visible artwork throughout. This is a cinematic illustrated tour, **not a continuous filmed or 3D camera walk**. The earlier door-projection experiment is archived at `/cinematic/arrival.html`; the procedural house remains at `/3d/`.

Desktop loads the 4K WebP artwork (~0.94–1.47 MB per scene); narrow screens use 1920 × 1080 versions. The next room is preloaded. Motion can be turned off, and system reduced-motion settings are respected. Fonts are bundled locally. The current tour does not require WebGL.

After `npm run build`, with `npm run preview` on port 4173, run `npm run test:cinematic`. It checks all nine rooms, details, five product hotspots, navigation, playback, forward/reverse scrolling, transition coverage, mobile layouts and reduced motion. Screenshots and results are saved in ignored `test-results/room-tour/`.

### Local 3D workshop preview

A separate Three.js walkthrough is available at `/3d/`. The original `index.html` remains unchanged, and nothing has been deployed.

```sh
npm install
npm run dev
```

Open **http://127.0.0.1:5173/3d/** (or the port Vite prints).

- Scroll down (or swipe up) to enter a compact woodland cabin. Each floor uses a 2×2 grid: three rooms and a stair corner, with shared-wall doorways instead of a corridor. The second floor is tucked under a sloping attic roof. Scroll back to retrace your steps.
- First, a framed certificate-style personal statement opens “A generalist, on purpose.” It hangs on a solid wall; the entrance window is beside the front door. The widened product room presents branded devices on properly supported shelves with engraved nameplates, and smaller prototypes on a wall shelf beside the interior door. Official app/site icons are bundled locally; their original URLs are recorded in `3d/assets/sources.json`. Device interfaces are illustrative displays, not screenshots of the products.
- The mobile studio has an Android figure, iOS display and shared KMP core against the window wall, viewed straight on. The complete-products workbench presents client/admin screens and storage. Upstairs are a connected backend model, a gaming desk with PC tower, two monitors, keyboard/mouse and chair, and the hearth. Furniture leaves the doorways clear; in-progress products use draft device outlines and text labels rather than invented logos.
- The native scroll distance is now 550vh, or 5.5 screen heights (previously 1250vh). Short stationary intervals at the room destinations provide time to look, without snapping or intercepting wheel/touch input. Camera response has also been tightened.
- Room navigation moves along the same physical camera path. It never opens a modal.
- Click an exhibit or the explicit case-study button to read details. Closing the details keeps you in the same room.
- Pause stops ambient animation; reset returns outside. Keyboard: Page Down/Up, arrows, Space, and Home/End use native page scrolling. Tab to room links or details and press Enter; Escape closes details.
- Reduced-motion preferences are respected. Project content remains available if WebGL cannot start.
- Case studies and contact details are imported directly from the original portfolio, rather than maintained as duplicate copy.

`npm run build` produces all local versions in `dist/`. `npm run preview` serves that build. Neither command publishes it.

With the development server running on port 5173, `npm test` checks all nine stops and floor heights, the welcome-board and individual-product interactions, locally loaded icons, staircase ascent, forward/reverse wheel movement, stationary viewing intervals, door opening, details preserving location, mobile overflow, reduced motion, and WebGL fallback. It saves screenshots in ignored `test-results/`. The test runner requires Playwright Chromium (`npx playwright install chromium` if not already installed).

For a visual walk-through audit, run the preview server on port 4173, then `node scripts/tour-audit.mjs`. It captures 31 positions, including transitions, and samples 701 camera positions against oriented solid-box geometry. This spatial check is supplemented by visual inspection; it does not replace the screenshot review or claim full physics collision detection.

The scene uses procedural geometry and requires no external model assets. Fonts are bundled locally, so the 3D preview does not depend on an external font service. The 3D view needs WebGL2; the original portfolio is linked as a fallback.

### Original portfolio

Static HTML/CSS/JS — no build step, no dependencies. Just open `index.html` in a browser.

## Contact

- Email: [mohammad.a.ihraiz@gmail.com](mailto:mohammad.a.ihraiz@gmail.com)
- LinkedIn: [linkedin.com/in/mihraiz](https://linkedin.com/in/mihraiz)
- GitHub: [github.com/MIhraiz](https://github.com/MIhraiz)
