# Inhabited house implementation plan

> **For agentic workers:** Use superpowers:executing-plans to implement task by task. User explicitly asked to start implementation; proceed inline in the already isolated v2 copy.

**Goal:** A coherent furnished home with a smooth tour and two distinct interior stairs.
**Architecture:** Shared measured stair curve and openings; opt-in collection arrangement; scene-component domestic props; consecutive ground exhibits and grouped basement displays.
**Tech Stack:** Three.js, Vite, Playwright.
**Spec:** HOME-REVISION.md

## Global constraints
Original source untouched. Exterior stairs and doors retain positions. Embedded model buffers. 400vh/logical unit. Exact product/status labels preserved. Hidden processes, headless GPU, no downloads/.bin requests. No deployment.

## Review focus
- Stair slab/upper-floor intersections and walking height, not only camera-eye clearance.
- Upper and ground ceiling aperture bearings; basement sky leaks.
- Wide room views and reverse/portrait movement; no stationary heading flips.
- Furniture supports, readable labels and doorways, including the original ground entry.
- Asset attribution, clear licenses, local embedded buffers and original-room regressions.

### Task 1: Separate stairs and continuous floor plan
Files: house-study/interior-route.js (curve and pose), interior-stairwell.js (bay + independent cellar), layout.js/camera-path.js (route), tree-profile.js/model.js (shell), room-study/model.js (opt-in aperture), rearranged-rooms.js (ground ceiling cut).
Produces interiorStairCurve and interiorStairPose(t); plan.interiorStair specifies bounds and progress. Generic curvedStaircase supports ascending/descending curves.
- [x] Add a failing route test for a distinct west upper descent, east cellar, monotonic height and supported joins.
- [x] Implement bay/openings and shared descending geometry/camera; keep existing exterior unchanged.
- [x] Run node route tests, then browser floor/eye/enclosure checks and fix actual geometry conflicts.

### Task 2: Domestic rooms and organized exhibits
Files: scene-components/domestic.js + index.js/README, house-study/mobile-room.js, rearranged-rooms.js, room-study/model.js/layout.js, house-study/layout.js, room-study/main.js.
Produces configurable roundTable, fruitBowl, cupboard, basket, hearthTools; existing furniture factories remain reusable. Imported assets only under house-study/assets/figures with source record.
- [x] Implement home composition and coherent display groups; apply bounds-based support placement.
- [x] Keep supplied portfolio content, move only room-owned arrangement, and verify visible labels and collection chair/table clearances in the browser.
- [x] Integrate only legally downloadable/local packaged figure assets, with attribution in the house notes.

### Task 3: Tour, review and documentation
Files: scripts/verify-canopy-*.mjs, docs/ROOM_BUILDING_GUIDE.md, room/component READMEs.
- [x] Build; run active canopy, component and room-study checks, including forward/reverse and narrow captures.
- [x] Inspect actual rendered room views and openings; record limitations accurately.
- [x] Request fresh whole-change review, fix material findings, verify original hashes, save local checkpoint.
