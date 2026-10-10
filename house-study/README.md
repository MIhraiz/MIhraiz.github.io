# Canopy v2: an inhabited tree house

Local review: http://127.0.0.1:5175/house-study/
Built preview: http://127.0.0.1:4175/house-study/

The 2026-10-10 finish revision adds botanical wallpaper with painted lower panels, including the upper product-side wall and both faces beneath the cellar stairs. Door openings use one timber liner. The cellar descent has oak treads, shaded sconces, books, cupboards and botanical prints. The west-window cupboard moves forward clear of the upper stair. Library/west-bay floor finishes meet without overlapping top faces, and the formerly disconnected ground return wall is joined. The opening foreground tree moves back/right; the camera route and scroll timing stay unchanged. User visual review remains pending.

`verify-west-bay-floor.mjs` probes exposed floor ownership and cupboard/stair clearance. `verify-warm-stair-decor.mjs` checks finish apertures, fixture mounting, the opening view and cellar doorway, and captures the tour plus angled Look around views. Shared construction lessons live in [the room guide](../docs/ROOM_BUILDING_GUIDE.md).

Set `VISUAL_AUDIT=0` only for a measurement-only run of the decor check; it skips captures without changing assertions. Default runs include screenshots. The latest full screenshot rerun and generic component screenshots hit capture timeouts, including on a serial retry; do not describe the complete suite as passing for this revision. Previously captured opening, finish and Look around views were visually reviewed. See the execution ledger for exact completed checks.

The independent v2 lives in portfoltio-canopy-v2; the original portfoltio directory remains untouched. Port 5174 currently serves Flash Store, so use the URLs above.

## Current journey

Garden -> accepted outdoor stairs -> upper side door/welcome -> collection -> published products -> Taking shape -> open west interior stair -> ground mobile -> systems -> Whole Product, Built Solo -> separate rear-right cellar stair -> gaming/hobbies -> hearth/contact.

The original main door stays at ground X 0, Z 8.58; the upper side door stays X 4.14, Z 3.8. The exterior stairs are unchanged. Floor heights are upper 4.0355, ground .0355, basement -3.1645. The open upper descent uses a modest bay extending the west wall from -3.55 to -4.90. It starts at [-2.1,4.0355,-1.15] and ends at [-2.65,.0355,3.2]. The cellar remains an independent east-side switchback with a halfway turn. A shared curve governs the new stair geometry and camera; floor/ceiling apertures and the home-only collection back wall clear its full walking width.

Progress: welcome .46, collection .65, published .832, prototypes 1, open stair 1.11-1.51, mobile 1.65, systems 1.98, full-stack 2.14, cellar descent 2.38-2.71, gaming 2.85, hearth 3.08. Scroll length is derived at 400vh/logical unit. Wide arrival views show the home before closer exhibit views. From upper entry to cellar entry, sampled travel is about 27.7 m / 679 degrees of accumulated horizontal rotation, versus 42.7 m / 964 degrees in checkpoint 469b953. This is a scoped route comparison, not a promise of zero turns.

## Rooms and content

- Upstairs: six released products and distinct prototype labels, paired reading chairs around a fruit bowl/table, a blanket basket and carved cupboards. The house-only arrangement leaves the original room-study composition unchanged.
- Ground: Android/Kotlin/iOS on a compact front-left window bench, with Offline-first, Koin & Ktor and Jetpack Compose reference compartments. Systems and full-stack sit consecutively along the right wall. The generic Architecture & Design System board mounts above full-stack; its former divider is removed. Storage occupies the stair bay.
- Basement: PC and dual displays, grouped peripherals, matched F1/CS display cupboards, a small figurine shelf, and hearth seating with table, log basket and tools. Repeated posters are removed. Gaming screens remain illustrative learning exercises.
- Character figures: Human adventurer and Orc from Kenney Mini Dungeon, CC0. See assets/figures/SOURCES.md and License.txt. These are original fantasy figures, not Geralt/Naruto; those examples lacked accessible verified downloads. Buffers/textures are embedded, and creator credit appears in About this house.
- Fireplace chimney and subtle smoke remain; the stack moves forward slightly to clear the west bay. Reduced motion freezes smoke, flame and water. Door-sign redesign remains deferred.

## Implementation and verification

layout.js controls measured route data. interior-route.js supplies the open-stair curve and pose. interior-stairwell.js builds the west bay and independent cellar. mobile-room.js and rearranged-rooms.js own room content. room-study/model.js accepts homeLayout for the house-specific furnishings and floor/back-wall openings. scene-components/domestic.js contains reusable content-free furniture/props. model-asset.js clones rigged models with their own skeletons; batching excludes skinned meshes.

Run npm run build, npm test, npm run test:room and npm run test:components. Active tests cover route geometry, full-width headroom, supported floors, enclosure, model bone ownership, source isolation, browser errors/downloads/.bin, detail actions, reverse travel, reduced motion and portrait views. Captures: test-results/entry-revision. Review findings and current results: shared ROOM_BUILDING_GUIDE.md and docs/canopy-v2/PROGRESS.md.

This revision is local and awaits user visual review. Existing Three.js bundle-size warning remains. No deployment is authorized.

The unused pocket to the left while descending the first cellar flight is enclosed beneath the north display ledge. A structural panel and west return meet the ledge underside and basement floor, finished with the existing wallpaper/paneling component. Bounds live in `plan.basement.sideEnclosure`. `node scripts/verify-cellar-side-enclosure.mjs` checks closure and clearance along the cellar route and captures views from the flight and below it. Camera and stair geometry are unchanged.

The five botanical landing prints and three generic hobby drawings are replaced with eight internet-sourced images: Git branching, GitHub Codercat, Java Duke/Star7, Witcher portrait/anniversary art, Counter-Strike 2, Naruto and F1 24. Frame dimensions follow the image proportions. At the user's request, artwork fills each frame without a generated white mat or caption. Sources and actual resolutions: [poster credits](assets/posters/SOURCES.md). The reusable `artPrint` component loads these local assets as part of scene readiness. `node scripts/verify-hobby-posters.mjs` verifies loading, proportions, edge-to-edge coverage and browser views; it watches for external requests, downloads and .bin requests.

2026-10-10 follow-up: all exhibit-side walls now use the botanical pattern, including the formerly plain full-stack doorway wall and product backing. `plan.upper.ceilingBounds` owns a single ceiling over the west bay and landing, replacing mismatched overlapping slabs and closing the exposed rear strip. `verify-finish-continuity.mjs` checks ceiling height/coverage, visible patterned surfaces, both sides of the arch openings and duplicate floor tops around the cellar. User-reported remaining doorway extras/step flicker have not been reproduced in the latest served scene and remain open pending a matching view. `inspect-finish-defects.mjs` saves direct comparison angles; captures must wait for inspection-return interpolation or hold the camera through the existing modal pause.
