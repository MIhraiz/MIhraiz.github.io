# Room-building guide

Updated 2026-10-11. This is the living guide for the one surviving 3D portfolio. Public routes are `/` (chooser), `/2d/` (original illustrated portfolio) and `/3d/` (house). Other experiments are retired. Git checkpoint `464702e` preserves the last complete pre-consolidation tree; historical plans/assets can be recovered from Git rather than kept as duplicate live apps.

Read [3D notes](../3d/README.md) and [component contracts](../scene-components/README.md) before scene changes. Keep source edits local; nothing is deployed automatically.

## Accepted experience

A cozy inhabited tree house in a dense forest, with a stream, bridge, front garden and subtle chimney smoke. Scroll through real three-dimensional rooms; doors animate on hinges. Generated artwork informs materials and mood but never overrides measured room connections. Modals present details, not substitute rooms.

The original ground front door stays at X0/Z8.58. Outdoor stairs start farther to its right, curve around the tree, and enter an upper-right door. Upstairs contains the generalist welcome, released products and Taking shape. A separate open west stair descends to ground-floor mobile and shared systems/full-stack. A rear-right cellar switchback, retaining its halfway turn, descends to gaming/hobbies and the hearth/contact area. The west bay enlargement is approved; do not turn the building into a huge house.

Shared-topic grouping needs user agreement. Already approved: systems/backend/full-stack in one workshop; gaming and hearth together in the basement; F1, Counter-Strike skins/peripherals and gaming/programming figures. Do not ask again about those pairings.

## Current status

| Area | Current implementation | Evidence or unresolved item |
| --- | --- | --- |
| Routes | Chooser `/`, current house `/3d/`, original `/2d/` | Development and production-preview checks pass; retired URLs return404 |
| Preservation | 2D markup/behavior retained, except asset URLs, metadata and chooser link | Normalized whole-file hash checked; separate original backup unchanged |
| Journey | Upper → ground → basement; two separate indoor stairs | Route curve/floor assignment tests; detailed house checks retained |
| Exterior | Accepted front-right ascent, stream, forest and moved foreground tree | Preserve clear initial view and walking corridor |
| Floors | Shared plank grid, lowered backing, one exposed owner per join | West bay and cellar duplicate-face regressions |
| Ceilings | One upper ceiling spans collection, bay and landing | Measured bounds replace offset slabs and rear opening |
| Finishes | Botanical paper/painted lower panels, one liner per internal doorway | Both wall faces and under-stair surfaces covered; inspect oblique views |
| Cellar left pocket | Finished enclosure under north display ledge | Ten open probes reduced to zero; camera clearance checked |
| Artwork | Eight downloaded gaming/development prints | Local loads, source aspect ratios and full-frame coverage checked |
| Identity and initial loading | Original 2D avatar replaces the UI monogram; 3D CSS is linked in the document head | Holding the entire 3D script still shows a styled loading screen; desktop/portrait checked |
| Open issues | Generalist door sign too large; user-reported doorway extras/step flicker not matched in all views | Keep open until reproduced and reviewed; tests alone are not acceptance |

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
- Posters fill timber frames edge to edge. No generated white mats or captions. Match frame proportions to source images; retain native-image white areas rather than stretching/cropping important artwork.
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

Final consolidation evidence: build, portable preservation, optional 240-hash backup audit, camera/layout, geometry/headroom/figures/enclosure/smoke and complete desktop/portrait/reverse tour pass. Root/2D/3D browser checks pass in development and built preview; no observed browser errors, downloads or .bin requests. Nothing deployed.
