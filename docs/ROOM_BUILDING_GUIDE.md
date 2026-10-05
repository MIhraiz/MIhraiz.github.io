# Canopy v2 - living room-building guide

Updated 2026-10-05. This file governs the independent Canopy v2 copy. The original project's lessons and history are preserved in [BASELINE-GUIDE.md](canopy-v2/BASELINE-GUIDE.md).

## Approved direction

Preserve the cozy inhabited-tree identity and generalist story. Corrected journey: outdoor stairs beginning right of the original main door and curving around the tree, a separate upper entrance on the right wall, then welcome/products/Taking shape, internal descent to ground-floor mobile and shared systems/full-stack workshop, then internal descent to basement gaming and hearth/contact. The user explicitly selected this floor distribution. Never change the original project.

The basement fireplace must connect to a modeled chimney visible outside, with a little smoke. The left exterior side is the current implementation choice to keep the front-right stair clear.

Original ports: 5173/4173. V2 ports: 5174/4174. No shared writable source/assets, no deployment. The baseline hash manifest and initial commit preserve the starting state. Door-sign resizing remains deferred.

## Rules carried forward

- Actual 3D rooms, openings and continuous camera movement; artwork guides atmosphere, not floor topology.
- Doors animate on hinges. No dark flashes, image swaps or modal-based room navigation.
- One measured floor plan controls walls, openings, stairs, camera and vegetation clearance. Keep 400vh per logical unit.
- Mount labels on real surfaces; ground rotated/scaled objects from their geometry bounds. Keep books, stands and laptops within their supports.
- Use continuous unrounded backing at floor/ceiling bearings; decorative bevels cannot be the only enclosure. Test upper-floor joins at the correct height as well as sky leaks.
- Separate aliasing, coplanar geometry, shadows, texture shimmer and true openings when diagnosing defects. Never hide bad geometry by disabling depth testing.
- Keep reasonable room scale and furnish it with objects relevant to the content. Preserve prototype focus and clear door/camera paths.
- Keep real product identities and supplied claims. M&B is live; the placeholder is E-Commerce; the published label reads FlashStore. Exact title: Whole Product, Built Solo.
- The principles frame is generic working philosophy. Gaming screens illustrate study work; no shipped game is implied.
- Components accept placement, dimensions, content and palette. Room content stays out of generic factories. Preserve supported-group hierarchy through batching.
- Keep buffers embedded and helpers hidden. Browser QA monitors downloads, .bin requests and errors with GPU enabled.
- Shared-topic rooms need agreement; workshop pairing and hobby collections are approved, gaming and hearth are now explicitly approved together in the basement.

## Current state and verification

The upper-first route is implemented in the independent copy. Latest correction restores the original main front door at ground height and moves the separate upper entrance onto the right wall. Products are upstairs; mobile and the shared workshop are at ground level; gaming and hearth are in the basement. The front-left chimney connects continuously to the fireplace and uses a sparse, low-opacity plume. Initial desktop captures and sampled camera/floor checks pass after repairing stacked-stair headroom, moving hardware clear of the cellar entrance, and extending the stairwell south bearing across the underground corner. The entrance-placement revision passes fresh route, geometry, enclosure and browser checks; user visual approval is pending.

Current acceptance commands: npm run build; npm test (layout/isolation/geometry/enclosure/smoke/browser); npm run test:room; npm run test:components. Results for this revision are recorded below when complete. Captures and reports stay in test-results. Tests are bounded evidence, not a guarantee about all angles or all GPUs.

## Decision log

- 2026-10-05: User approved a complete separate version and cozy/sheltered upward exterior stairs. Copied all required working files including untracked work, created a standalone baseline commit and hash manifest, and installed independent dependencies. The original was not modified.
- 2026-10-05: Upper floor uses the existing main footprint with workshop front, gaming rear-right and hearth rear-left. New apertures take precedence over inconsistent generated-image windows. The outdoor stair curve uses a smooth envelope around the irregular trunk; camera and treads share it.
- 2026-10-05: Windows and trim were adjusted to clear exhibits. Foliage in the new eye corridor was pruned without clearing the forest. The full-stack source story remains separate from systems architecture. Hearth contact links resolve against the new project root.

Update this guide and the appropriate room/component README in the same change as a decision, reusable lesson or verified repair. Record limitations honestly and verify original hashes before every handoff.

- 2026-10-05: Final review repairs verified: the contact invitation now stands on the mantel clear of windows; text encoding is corrected; measured inner rail clearance is approximately 1.153 m. There are 1,800 successful upper-room seam probes and no sampled camera/floor conflicts. The climb remains open between covered landings, following the chosen option.

- 2026-10-05: User corrected the journey to enter upstairs via front-right outdoor stairs, then descend through ground and basement. User selected mobile/shared full-stack on ground and gaming/hearth below, with a visible chimney and very light smoke. Revised implementation in progress.

- 2026-10-05: Implemented corrected floor distribution and front-right entrance ascent. Four internal stair flights preserve halfway turns; optional thin stair undersides prevent upper supports occupying lower headroom. Hardware moves to the gaming side wall to clear the basement doorway.
- 2026-10-05: Visual tour exposed a sky opening between the basement room edge and the wider stairwell. Extend structural backing through the entire floor/ceiling bearing, including the extra stairwell width. A fresh review confirmed closure and measured at least 1.258 m above the eye across its stair samples.
- 2026-10-05: Chimney route runs behind the firebox and underground to the front-left exterior stack. Small smoke plume, no thick clouds; reduced motion freezes it. Left/front placement and seven sprites are implementation choices, not separate user approvals.

## Current status (2026-10-05)

| Area | Implemented state | Evidence / remaining review |
| --- | --- | --- |
| Preservation | Original files unchanged; separate v2 directory and ports | 240 baseline hashes match |
| Entrances | Original ground front door retained; external stairs wrap right to a separate upper side door | Modeled door positions, shared stair curve, floor/eye checks and desktop/narrow tour pass |
| Upper floor | Collection, six shipped products, Taking shape | Existing exhibit geometry elevated as a group; dedicated stops |
| Ground floor | Mobile and shared systems/full-stack workshop | Correct floor-height checks and clear camera path |
| Basement | Gaming, hobby collection and hearth/contact | Hardware moved away from entrance; all sampled floor/eye checks clear |
| Enclosure | Continuous underground stair/room bearings | 2,400 seam probes; repaired corner visually rechecked |
| Chimney | Connected left/front exterior flue; short sparse plume | Seven sprites; reduced-motion check; 3,698 visible smoke pixels differ from hidden-smoke capture |
| Overall | Implemented locally; not deployed | User visual approval pending; door-sign redesign still deferred |

- 2026-10-05 verification: build, active canopy suite, component regressions and original room-study suite passed. The built-preview tour also passed. No observed browser errors, downloads or .bin requests. Final portrait framing includes all five systems modules. Existing large-bundle warning remains.

- 2026-10-05 user correction: keep the main door at its original ground location. Start outdoor stairs a little farther right and curve around the tree to a separate upper door on the right side. Do not lift the main doorway upstairs or end the exterior stair at the front facade.
- 2026-10-05 implementation: restored the ground vestibule and approach stones; added a true upper-right wall aperture/hinged door and supported side landing; enclosed the superseded upstairs front doorway. Moved the systems bench and its mounted heading/library to the ground workshop east wall to leave the restored entrance clear. Content and floor allocation are preserved. Fresh visual/geometry checks pass.

- 2026-10-05 verified join lesson: a rectangular landing can cover the final ascending treads even when eye clearance passes. Fit the landing polygon to the stair endpoint's two actual deck-edge vertices; check walking height, not only the camera near plane. The right porch now uses this construction. Outdoor foliage is excluded from room interior volumes while indoor plants are retained.
- 2026-10-05 final checks for side-entry revision: build, active canopy suite and baseline room-study suite passed. Desktop/narrow captures confirm the restored ground front door and the upper side entry. No observed browser errors/downloads/.bin requests; 240 original hashes unchanged. Door-sign redesign and user visual approval remain open.
