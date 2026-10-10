# Canopy v2 - living room-building guide

Updated 2026-10-10. This file governs the independent Canopy v2 copy. The original project's lessons and history are preserved in [BASELINE-GUIDE.md](canopy-v2/BASELINE-GUIDE.md).

## Approved direction

Preserve the cozy inhabited-tree identity and generalist story. Corrected journey: outdoor stairs beginning right of the original main door and curving around the tree, a separate upper entrance on the right wall, then welcome/products/Taking shape, internal descent to ground-floor mobile and shared systems/full-stack workshop, then internal descent to basement gaming and hearth/contact. The user explicitly selected this floor distribution. Never change the original project.

The basement fireplace must connect to a modeled chimney visible outside, with a little smoke. The left exterior side is the current implementation choice to keep the front-right stair clear.

Original ports: 5173/4173. V2 ports: 5175/4175. No shared writable source/assets, no deployment. The baseline hash manifest and initial commit preserve the starting state. Door-sign resizing remains deferred.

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

The user authorized implementing the inhabited-home direction on 2026-10-10, with two separate interior stairs, modest enlargement and fewer camera turns. The current code has a west-side open curved upper descent and an independent rear-right cellar switchback. A 1.35 m west bay replaces the old wall/eave; the accepted exterior stair and both exterior doors retain their positions. Products and reading furniture remain upstairs; mobile and consecutive systems/full-stack benches are at ground level; the grouped hobby cabinets and hearth are below.

The previous visual approval applied to exterior stairs, not the newly rebuilt interior or room compositions. Current browser captures show fruit-table seating, carved storage, the open descent and locally packaged Kenney fantasy miniatures. New route and bone-ownership tests pass. The full-width headroom regression reproduced the old arch/wall conflict, then passed after the home-only geometry repair. Final build, active regression suite, default room-study and component checks pass; the built-preview browser tour also passes.

Current local URLs: dev http://127.0.0.1:5175/house-study/ and built preview http://127.0.0.1:4175/house-study/. Port 5174 now serves the user's unrelated Flash Store app; do not stop it or treat any HTTP 200 response there as the portfolio. The local helper verifies the served page identity.

Acceptance commands: npm run build; npm test (home route/full-width stair clearance/figures, canopy isolation/eye-floor/enclosure/smoke/browser); npm run test:room; npm run test:components. These tests provide bounded evidence, not user visual approval.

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

## Current status (2026-10-10)

| Area | Implemented state | Evidence / remaining review |
| --- | --- | --- |
| Preservation | Original files unchanged; independent v2 | 240 saved hashes checked during this change |
| Exterior | Original main door and upper side entrance; accepted curved outside stairs | Positions preserved |
| Interior stairs | Open west upper descent; separate rear-right cellar switchback | Shared curves, positive inner radius, full-width headroom check added; visual approval pending |
| Upper floor | Product/prototype displays; paired chairs, fruit table, carved cupboards | House-only composition; original room-study retained |
| Ground floor | Mobile front-left; systems/full-stack consecutive on right wall | Removes opposite-wall turn and cross-room return; small principles board on wall |
| Basement | PC/hardware, matched hobby cupboards, miniature shelf and hearth seating | Real imported CC0 figures visible; supports reviewed |
| Camera | Same 400vh/unit scale, curve-driven descent, wider arrivals | About 35% less distance and 30% less horizontal rotation from upper entrance to cellar entrance vs 469b953 |
| Chimney | Sparse plume preserved; front-left stack shifted 0.65m forward to clear new bay | Reduced-motion behavior retained |
| Overall | Implemented and verified locally; not deployed | User visual approval and deferred door-sign redesign remain open |

- 2026-10-05 verification: build, active canopy suite, component regressions and original room-study suite passed. The built-preview tour also passed. No observed browser errors, downloads or .bin requests. Final portrait framing includes all five systems modules. Existing large-bundle warning remains.

- 2026-10-05 user correction: keep the main door at its original ground location. Start outdoor stairs a little farther right and curve around the tree to a separate upper door on the right side. Do not lift the main doorway upstairs or end the exterior stair at the front facade.
- 2026-10-05 implementation: restored the ground vestibule and approach stones; added a true upper-right wall aperture/hinged door and supported side landing; enclosed the superseded upstairs front doorway. Moved the systems bench and its mounted heading/library to the ground workshop east wall to leave the restored entrance clear. Content and floor allocation are preserved. Fresh visual/geometry checks pass.

- 2026-10-05 verified join lesson: a rectangular landing can cover the final ascending treads even when eye clearance passes. Fit the landing polygon to the stair endpoint's two actual deck-edge vertices; check walking height, not only the camera near plane. The right porch now uses this construction. Outdoor foliage is excluded from room interior volumes while indoor plants are retained.
- 2026-10-05 final checks for side-entry revision: build, active canopy suite and baseline room-study suite passed. Desktop/narrow captures confirm the restored ground front door and the upper side entry. No observed browser errors/downloads/.bin requests; 240 original hashes unchanged. Door-sign redesign and user visual approval remain open.

## 2026-10-10 room-organization review

User feedback: stairs look good, rooms are messy and content is poorly organized. Preserve the current stairs, entrances, floor allocation, theme and original project. Do not interpret passing camera/enclosure tests as approval of room composition.

Fresh headless GPU browser tour (desktop, narrow, forward/reverse and dialogs) passed functional checks with no recorded browser errors, downloads or .bin requests. Visual review identified: the small prototype shelf competes with the large published cabinet on the same wall beside an arch; the generic principles board is on a freestanding divider interrupting the shared workshop; hardware, racing, skins, knives and figures are dispersed around the basement; two programming/gaming posters repeat between desk and collectible walls. Close-up camera framing often omits the overall furniture arrangement. These are organization findings, not newly repaired defects.

Proposed bounded design, awaiting review: give published products the main upper display wall and Taking shape a separate wall-side shelf; consolidate reading chairs into a window corner. Keep the mobile bench's Android/Kotlin/iOS order and group reference content on one secondary shelf. Keep systems/full-stack as clearly aligned opposing work areas, move the principles board onto the full-stack wall, and remove its freestanding divider. Consolidate basement PC/hardware, grouped hobby displays, and a distinct hearth seating area; remove duplicate decorative posters, not portfolio content. Frame each room on arrival before approaching its primary exhibits. Apply consistent shelf-label mounting and support spacing with reusable components; check camera clearance, doors, desktop/narrow framing and original-source isolation after implementation.

No room geometry or camera code changed during this review. Next step is approval of this short design under the brainstorming workflow before implementation.

## Interior stair and camera brainstorming (2026-10-10)

The user likes the inhabited-home direction (reading upstairs, making things on ground, relaxing below), but requires a clean, smooth camera path with as few turns as possible while showing all room content. Individual suggested furnishings remain ideas, not an explicit checklist. The user proposes relocating the upper-to-ground stair indoors, referencing a local image of an open curved stair with a continuous railing and planting beneath it. The image was inspected after converting AVIF to PNG solely for viewing. It guides spatial openness and flow; its marble/glass finish and dimensions are not requirements.

This is an exploratory floor-plan idea, not approval to rebuild stairs. Exterior stair acceptance remains valid; the proposed change concerns the upper-to-ground interior connection. Current code and geometry are unchanged. The current rear switchback and the ground-floor return to the cellar entrance are contributors to repeated direction changes.

Recommended concept to explore: an open wall-side interior stair with one broad bend, integrated into a continuous forward progression through displays. Compare it with a straighter wall-side descent, which minimizes turning but needs more uninterrupted run. The current upper-to-ground drop is 4 m, so footprint, headroom and openings must be measured before selecting a shape or location. Avoid claiming the pictured stair can fit unchanged.

Camera design principle: arrange topic displays in walking order, give each room a wide establishing view, then approach its key content using small gaze changes. Household details should remain visible within these wider views. Adding a close-up for every prop would increase turns and tour duration. Ground-floor exhibit placement and the basement approach should be considered together, so improving the upper stair does not introduce another return trip elsewhere. No new room-topic groupings are proposed.

## 2026-10-10 implementation decisions and lessons

- User explicitly approved starting implementation after specifying DISTINCT upper-to-ground and basement stairs, a modest size increase if needed, and free/open licensed character figures. This supersedes the earlier brainstorming-only status above.
- West wall moves from X -3.55 to -4.90 along the stair bay; floor heights remain unchanged. Only the upper descent is replaced; the existing cellar halfway turn remains a separate connection.
- Mobile now occupies the front-left window bench, followed by systems and full-stack along the right wall. Moving the principles frame off its freestanding divider clears the room. Household details are grouped into a reading corner, working/storage areas and hearth seating.
- Generic domestic components provide tables, fruit bowls, cupboards, baskets and fireplace tools. Real objects are grounded using their measured supports; supplied portfolio claims stay in room files.
- Available Geralt/Naruto listings did not provide accessible verified downloads. Original Kenney Human/Orc miniatures are used as clearly identified CC0 alternatives, with creator credit and license retained. They are not representations of those named characters and have not received specific visual approval.
- Rigged imported models require SkeletonUtils.clone so each instance owns its bones. Static batching must skip SkinnedMesh; merging its vertices discards required skinning attributes. A browser regression first observed 14 foreign bones in each figure, then zero after the fix.
- A camera centerline check is insufficient for stairs: sample standing headroom across the walking width. The retained old back-wall wing, arch upright and support intersected the new route even though center-eye rays had passed. Remove/adapt the old structure for the house variant; preserve the default trial room.
- A curved stair's minimum horizontal radius must exceed its deck half-width with margin, or inner treads fold. An initial curve failed with .337 m radius; revised broad controls pass the >.80 m check. The stair's endpoint motion slows to meet the room approach without a position overshoot.
- Close structural floor/ceiling bearings, but keep decorative plank top faces above their solid backing to prevent coplanar flicker. Remove exterior eaves and landscaping that end up inside newly enclosed room volumes.
- Preview-port identity matters: the old dev port belongs to Flash Store in this session. V2 now uses 5175/4175; original files and unrelated processes remain untouched.

Final 2026-10-10 evidence: npm test passed with distinct stair/curve tests, 505 standing-width headroom rays, rigged-model ownership, 240 original hashes, route eye/floor checks, 2,400 enclosure probes, reduced-motion smoke, desktop/portrait/reverse tours and dialogs. Build, default room-study and component suites passed; built-preview tour passed. Fresh review's headroom finding was reproduced and fixed; displaced exterior fern was removed and ceiling capture rechecked. The west bay has stone bearing walls down below the stream-bank terrain, avoiding an exterior floating-floor gap. No browser errors, downloads or .bin requests observed. Existing large Three.js chunk warning and deferred door-sign redesign remain; new visuals await user feedback.
