# Room-building guide

Updated 2026-11-24. This is the living guide for the one surviving 3D portfolio. Public routes are `/` (chooser), `/2d/` (original illustrated portfolio) and `/3d/` (house). Other experiments are retired. Git checkpoint `464702e` preserves the last complete pre-consolidation tree; historical plans/assets can be recovered from Git rather than kept as duplicate live apps.

Read [3D notes](../3d/README.md) and [component contracts](../scene-components/README.md) before scene changes. Keep source edits local; nothing is deployed automatically.

## Accepted experience

A cozy inhabited tree house in a dense forest, with a stream, bridge, front garden and subtle chimney smoke. Scroll through real three-dimensional rooms; doors animate on hinges. Generated artwork informs materials and mood but never overrides measured room connections. Modals present details, not substitute rooms.

The original ground front door stays at X0/Z8.58. Outdoor stairs start farther to its right, curve around the tree, and enter an upper-right door. Upstairs contains the generalist welcome, released products and Taking shape. A separate open west stair descends to ground-floor mobile and shared systems/full-stack. A rear-right cellar switchback, retaining its halfway turn, descends to gaming/hobbies and the hearth/contact area. The west bay enlargement is approved; do not turn the building into a huge house.

Shared-topic grouping needs user agreement. Already approved: systems/backend/full-stack in one workshop; gaming and hearth together in the basement; F1, Counter-Strike skins/peripherals and gaming/programming figures. Do not ask again about those pairings.

## Current status

| Area | Current implementation | Evidence or unresolved item |
| --- | --- | --- |
| Routes | Chooser `/`, current house `/3d/`, original `/2d/` | Development and production-preview checks pass; retired URLs return404 |
| Preservation | 2D markup/behavior retained, except asset URLs, metadata, chooser link and the 2026-11-26 in-progress additions | Normalized whole-file hash checked; separate original backup unchanged |
| Journey | Upper → ground → basement; two separate indoor stairs | Route curve/floor assignment tests; detailed house checks retained |
| Exterior | Accepted front-right ascent, stream, forest and moved foreground tree | Preserve clear initial view and walking corridor |
| Floors | Shared plank grid, lowered backing, one exposed owner per join | West bay and cellar duplicate-face regressions |
| Ceilings | One upper ceiling spans collection, bay and landing | Measured bounds replace offset slabs and rear opening |
| Finishes | Botanical paper/painted lower panels above ground, coursed stone in the cellar, one liner per internal doorway | Both wall faces and under-stair surfaces covered; inspect oblique views |
| Cellar left pocket | Finished enclosure under north display ledge | Ten open probes reduced to zero; camera clearance checked |
| Artwork | Seven downloaded gaming/development prints; the Git landing diagram is a drawn slate board | Local loads, source aspect ratios and full-frame coverage checked |
| Identity and initial loading | Original 2D avatar replaces the UI monogram; 3D CSS is linked in the document head | Holding the entire 3D script still shows a styled loading screen; desktop/portrait checked |
| Review fixes 2026-11-24 | Plaques, launch screens, fire, stone cellar, culling, gaze and portrait hearth | `npm run test:review` and captures; visual approval pending |
| Open issues | Generalist door sign reduced to .56 scale with avatar seal, awaiting review; real product screenshots not supplied; user-reported doorway extras/step flicker not matched in all views | Keep open until reproduced and reviewed; tests alone are not acceptance |

## Geometry and camera rules

- `3d/house/layout.js` controls floors, apertures, stairs and route. Share actual curves between meshes and camera. Keep400vh per logical unit and normalize by endProgress (currently3.08).
- Keep the camera corridor clean, with establishing views then small gaze changes. Show topics in walking order. Do not add abrupt turns, artificial threshold holds, frame swaps or dark transitions.
- Use continuous unrounded structural backing at bearings. Keep it below decorative floor tops. Every exposed floor region has one owner; never solve z-fighting by disabling depth testing.
- Stair treads have a6mm lip. Place adjacent landing boundaries against that lip. Where a continuous floor supplies the last walking surface, omit the duplicate final tread.
- Curved stairs need horizontal curvature radius greater than deck half-width. Check standing headroom across the walking width, not just the camera center ray.
- Close unused pockets with measured panels/returns outside both stair widths. Do not restore solid supports that fill the lower flight's headroom. `plan.basement.sideEnclosure` governs the left pocket under the first cellar display ledge.
- Cover both visible wall faces, returns and under-stair surfaces. Wallpaper holes follow the actual curved door opening. One timber liner spans each internal doorway; avoid layered arches and nested trims.
- Match wall fixtures to finished faces, not masonry center planes. Keep posters clear of trim bands, handrails and openings. Seat objects using transformed geometry bounds and actual support surfaces.
- Sample vegetation along the opening approach, not only at progress zero. Outdoor foliage should not intrude into room volumes or obscure chimney smoke.
- Distinguish aliasing, texture shimmer, shadow artifacts, coplanar faces and real holes before changing geometry. Test moving and oblique views. All offscreen passes share exact integer dimensions and multisampled colour buffers.

## Content and reusable components

- Exact title: **Whole Product, Built Solo**. Published products include M&B; display **FlashStore** without .ps. Prototype laptop reads **E-Commerce**. The small **Architecture & Design System** frame describes generic working principles; do not restore rejected backend cables between laptops.
- Mobile labels: **Jetpack Compose**, **Koin & Ktor**, **Offline-first**. Preserve the open stair entrance arrangement and compact reference objects.
- Use real household objects and subject-related decor, not repetitive filler. Artwork now uses Witcher, Counter-Strike, Naruto, F1, Git, GitHub and Java sources.
- Wall boards use lit slate with large cream/brass lettering, never glowing white paper. Posters fill timber frames edge to edge. No generated white mats or captions. Match frame proportions to source images; retain native-image white areas rather than stretching/cropping important artwork.
- Components are content-independent and configurable. Keep portfolio claims, artwork URLs and placement in room modules. Document factory API changes in the component README.
- Group hierarchy survives batching. Skip skinned meshes in static merging; clone their skeletons per instance. Keep model buffers embedded and required texture files local.
- Record source, credit, ownership and actual resolution for external assets. Do not label a600×900 download as4K because its filename contains2x.

## Verification and maintenance

Use package.json's current commands. `npm test` checks portable content preservation, layout/route and the three experiences. `npm run test:3d` tours the house and verifies its geometry, enclosure, figures and reduced-motion smoke. Finishes, decor and poster checks are separate focused suites. `npm run test:original` is a machine-local safety audit against the preserved sibling backup; override ORIGINAL_PORTFOLIO if needed.

Use headless Chromium with --enable-gpu and acceptDownloads:false; record browser errors, downloads and .bin requests. Verify the built preview when changing routes or assets. Check chooser desktop/portrait layout, keyboard focus, direct entry URLs, return links, 2D studies and CV. The chooser must not eagerly load Three.js or models.

Wait for the650ms return-from-inspection interpolation before labeling a screenshot. Diagnostic scripts may hold a known camera through the existing modal pause; label such images as inspection views, not normal tour framing. Passing measurements are bounded evidence, not user visual approval.

Update this guide, its status table and affected READMEs in the same change as decisions or reusable lessons. Distinguish implementation, measured evidence, user preferences and unresolved issues. This is per-change maintenance, not a background synchronization service.

## Recent decisions

- 2026-10-10: User requested closing the unused pocket left of the first cellar descent. Added a finished front wall and west return from basement floor to display-ledge underside; route/stairs preserved.
- 2026-10-10: Replaced botanical/generic prints with internet artwork; user then explicitly removed every inner white border. ArtPrint retains full-frame image proportions and local loading.
- 2026-10-10: Reproduced offset/missing upper ceiling and plain exhibit-wall finish; repaired both. Other doorway/flicker reports remain open because fresh captures did not reproduce all reported views.
- 2026-10-11: User authorized deleting other proof-of-concepts and consolidating to `/3d/`, `/2d/` and a chooser at `/`. Preserved complete house checkpoint464702e; retained only active assets/components/tests. Removed comparison-only UI and images, stale helpers/docs, unused model downloads and old build/capture output. The separate original repository remains a recovery copy and is not a live dependency.
- 2026-10-11 review: corrected 2D social-image metadata after moving the banner, and separated machine-local backup verification from portable default tests. Route migration must cover metadata and operational scripts as well as imports.
- 2026-10-11: User requested the same avatar as the 2D experience instead of the UI mi. mark. The chooser header, 3D header and loading screen share `/profile/photo.jpg` and `shared/identity.css`. The original 2D page is unchanged.
- 2026-10-11: User reported a raw-HTML flash while opening /3d/. Reproduced by holding the main JavaScript request: loading layout was static and unstyled because CSS was imported only through JavaScript. Stylesheets now load directly from the HTML head. Essential layout must not wait for the heavy 3D module graph; verify-first-paint.mjs exercises this delay explicitly. Always read/write UTF-8 explicitly on Windows to preserve UI arrows and punctuation.
- 2026-11-23: User moved the project between coding agents and required it to stay agent-agnostic. AGENTS.md now states the rule; the Codex-specific shell parameter was replaced, the plugin-named plan folder moved to `docs/plans/` without its skill directive, and agent state directories are ignored. User also asked for a server-free review link: `npm run build:file` produces `dist-file/` with each page self-contained. Verified chooser, 2D and 3D load from file:// in headless Chromium with no errors or failed requests; visual review of the house in that mode is a smoke check, not a full tour.
- 2026-11-24: User asked to fix all review findings. Implemented, awaiting visual review: (1) plaque canvases share the plaque's proportions, so text is no longer stretched; (2) the stream mirror had redrawn the whole world every frame, even indoors: it now refreshes only outdoors, when the camera moves, at most every second frame, and skips interiors and grass; unseen floors are culled by route position, small bevels and background boughs use fewer segments, and contact shading fades out at garden distance; (3) caption numbers derive from the stop order; (4) stair gaze stays under 33 degrees, trunk bark follows arc length and a lantern lights the stair top; (5) exhibit collisions cleared; (6) plaques are lit engraved brass in Fraunces; boards use DM Sans; (7) product devices show branded launch screens built from their icon, name and caption, never invented screenshots; (8) the hearth has layered flames, coals, sparks and flicker; (9) cellar walls are coursed stone; (10) a pilaster and different plaque heights separate the two benches; (11) portrait hearth framing; (12) smaller door certificate with the avatar seal.
- Lessons: draw canvas text only after web fonts load (`scene-components/canvas-text.js`). Bring images drawn to canvas through Vite imports, because file:// images taint a canvas. Full visibility must be restored for a shadow refresh and for Look around. Compare culled and unculled captures along the route: exterior windows show the collection and workshop, so those stay visible outside.
- Culling toggles meshes, never groups that contain lights: a changed light count recompiles every shader and froze the cellar descent for six seconds. Check normal-motion scrolling for long frames, not only still views.
- 2026-11-24: User reported the gamer sign, desk and posters misaligned. Desk, sign, Duke print, rug and stop camera now share `plan.gamingAxisX` (2.73, midway between the doorway trim and east wall); the camera faces the wall squarely and keeps the sign in frame; the desk no longer enters the doorway. The Witcher print shares Duke's center height (2.06 m above floor) and sits midway between its neighbouring shelves; the retro shelf mounts against the wall. Keyboard is centered on the desk and monitor posts sit behind the screens. This supersedes the earlier right-offset sign. Guarded by `test:review`; awaiting visual approval.
- 2026-11-26: User added KSwatch (open-source KMP colour picker), Flaremap (symptom/meal/sleep tracker with AI flare-trigger analysis; local project folder `Rifq`) and Pathfinder (AI-powered job scraper; folder `job-finder`) to the work in progress. The Taking shape rack now holds three brass draft phones (Omailo, Onfinity, Flaremap), two draft laptops at .48 scale (E-Commerce, Pathfinder) and a KSwatch colour-chip fan on the top shelf. User then asked for the same additions on the 2D page: its in-progress list gained the three items (the 3D dialogs read it), and `docs/preservation.json` records the new 2D hash. Awaiting visual approval.
- 2026-12-03: User reported white boards that were unreadable and felt off in the rooms (architecture board, hearth contact card, Design notes folio). Cause: unlit bright paper (unaffected by room light) with small grey text. Boards are now lit dark-green slate with Fraunces titles, brass headings and cream text sized from the board; the folio uses lit parchment; the contact card is one centred statement; board copy is one line per section. Awaiting visual approval.
- 2026-12-03: User flagged the white diagram on the upper cellar landing (the Pro Git branch screenshot) as unreadable and weak. Replaced with a slate `documentBoard` titled “Branch. Review. Merge.” whose canvas-drawn graph shows main, one feature branch and its merge with large labels. The downloaded image and its credit were removed; poster checks now expect seven prints. Awaiting visual approval.
- 2026-12-09: User chose a GitHub Actions deploy. `.github/workflows/deploy-pages.yml` runs `npm ci` and `npm run build`, then publishes `dist/` on every push to `master` or when started by hand. The built-in branch build would publish the unbuilt source. Pages Source must be "GitHub Actions". Not yet run on GitHub.
- 2026-12-09: User reported the live 3D page slow and glitchy on mobile and chose a quality tier plus a scroll fix, with the scene unchanged. On coarse-pointer devices (phones, tablets) the renderer caps pixel ratio at 1.25, uses a 2048 PCF shadow map instead of 4096 PCF-soft, and skips the AO composer. The canvas and scroll length follow the large viewport (`100lvh`), so the address bar showing or hiding no longer reallocates the canvas or moves progress. Emulated Pixel 7: canvas 515x1048, was about 824x1678. Not yet confirmed on a real phone.
- 2026-12-09: User reported that swiping didn't scroll on phones and that the loading screen flickered with the house visible behind it. Cause of the swipe: OrbitControls sets inline `touch-action:none` on the canvas even while disabled. The canvas now clears it, so `#scene` decides: pan-y while touring, none while looking around. Raw touch swipe in an emulated Pixel 7 scrolls 385 px; on the live build before the fix it scrolled 0. Until `data-ready`, the page can't scroll and the canvas is hidden; the loading screen fills the large viewport. Still slow on a real phone; not yet resolved.
- Measured 2026-11-24 in headless Chromium, 1440x900: opening view 12.1M to 2.5M triangles, 4367 to 1284 calls, 27 to 60 fps; hearth 3.5M to .65M. At 390x844 the opening view went from 6.6M to 2.1M. `npm run test:review` enforces budgets. While scrolling the whole route at normal motion both sizes held 60 fps with no frame over 22 ms (2.98M triangles on the approach, 1.5M in the cellar). Physical phones were not tested.

Final consolidation evidence: build, portable preservation, optional 240-hash backup audit, camera/layout, geometry/headroom/figures/enclosure/smoke and complete desktop/portrait/reverse tour pass. Root/2D/3D browser checks pass in development and built preview; no observed browser errors, downloads or .bin requests. Nothing deployed.
