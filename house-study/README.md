# Canopy v2: an inhabited tree house

Local review: http://127.0.0.1:5175/house-study/
Built preview: http://127.0.0.1:4175/house-study/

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
