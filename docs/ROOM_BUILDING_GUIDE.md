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
| Interior finishes and floor joins | Botanical wallpaper/painted lower panels, warmer furnished cellar, continuous return wall and single doorway liners; west storage moved clear of stair | Targeted floor, aperture, mounting and opening-view checks; user visual review pending |
| Opening vegetation | One foreground tree moved back/right to (6.5, 18) in XZ | Initial approach sampled through progress .10; camera route unchanged |
| Follow-up finish defects | Pattern continued across formerly plain exhibit walls; single upper ceiling spanning bay/landing | Targeted checks pass; user-reported remaining doorstep flicker/doorway extras are unresolved until reproduced in the same view/version |
| Personal artwork | Eight local publisher/project images replace botanical/generic framed prints | User requested gaming/development art, then explicitly removed inner white borders; images fill source-proportioned frames |
| First cellar flight, left side | Unused pocket beneath the display ledge enclosed with a finished wall and end return | Ten previously open probes now closed; cellar camera clearance and before/after inspection views checked; user review pending |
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

## 2026-10-10 finish and junction repair

The user likes the overall house, but reported a gloomy empty cellar stair, storage intersecting the upper stair, floor gaps/flicker, disconnected wall returns, missing wallpaper and nested cellar doorway trim. Later feedback identified a foreground tree obscuring the opening. These specific defects are not covered by the earlier positive overall feedback.

- Give every exposed floor region one owner. Structural backing stays below the finish. West bay and library boards share the ground-floor row grid; the old wall plinth is recessed. The cellar connector and sideboard ledge meet the library edge at X=1.20. The continuous cellar floor supplies the terminal tread instead of overlapping another tread/landing.
- Account for the actual 6 mm tread lip when placing adjacent landings. The halfway landing begins at X=3.656, meeting the first flight's cap; this keeps the camera's X=3.65 sample inside the tread instead of exactly on a floating-point seam. Added floor probes and the full camera/floor route check pass.
- Join wall returns physically; cover both visible faces, small returns and areas beneath stairs. Match wallpaper apertures to actual arches, not rectangular substitutes. Use one timber doorway liner through the wall thickness rather than stacked decorative arches.
- Mount fixtures against measured FINISHED wall faces. Shared finishFaces positions govern the prints and sconces. Keep framed art clear of the lower-panel trim band.
- The ground west cupboard is now at [-4.46, F, 4.15], clear of the upper descent. Cellar landings have wood treads, shaded lights, books, storage and botanical prints. These finish choices await user visual review; route and scroll timing are unchanged.
- Check vegetation throughout the opening approach, not only at progress zero. The moved tree previously intersected the center view only 1.53 m ahead at progress .03. Its new position is X=6.5, Z=18.
- Review angled Look around views in addition to the tour. A centerline/enclosure pass alone does not detect exposed duplicate floor faces or missing finishes.

Regression evidence during diagnosis: the initial west-floor check found 21 duplicate-face samples, 7 finish dips and 213 storage/stair intersection samples. Expanded junction probes reproduced additional cellar overlaps, including two final connector/ledge samples identified by review. Current targeted reports cover floor ownership/clearance, 13 finish apertures, fixture mounting, doorway clearance and opening-tree visibility. Final command outcomes are recorded in docs/canopy-v2/PROGRESS.md; passing measurements are bounded evidence, not visual approval.

### Follow-up: reported defects persisted (2026-10-10)

- User still reports bare published-side/full-stack walls, a ceiling cut, disconnected walls/floor glitches from the earlier screenshot, and intrusive basement doorway parts/missing under-stair finish. Do not treat the previous visual checks as acceptance or dismiss these reports.
- Reproduced a deliberately plain full-stack doorway finish and a ceiling ownership defect: the bay underside was at 7.85 m versus the room's 7.79 m, with uncovered rear-landing area. Replaced the separate slabs with one ceiling from `plan.upper.ceilingBounds`; pattern now continues around exhibit walls and doorways. Beam lengths follow the expanded enclosure.
- Fresh regression first failed at 11 ceiling samples and one patterned-wall sample; after repair it reports zero failures. Arch-edge clearance and the sampled cellar/landing floor grid also pass. These last two results mean the remaining reported extras/flicker were not reproduced, not that the user's issue is resolved.
- Fresh batched and unbatched views show paper to the right of published products and under the cellar stairs, plus a single clear cellar frame. Current browser-tab inventory exposed no tabs; the request for the user's current URL is pending. Compare the same loaded version and angle before another geometry change.
- A screenshot captured during the 650 ms return-from-inspection blend can show the wrong room even when progress already matches. Wait for the camera to settle, or hold a known camera using the existing modal pause for diagnostic views. Label these as inspection views, not normal tour framing.

### Personal posters (2026-10-10)

- User asked to replace generic filler prints with gaming and development artwork from the internet. Installed Git/GitHub/Java near the work/landing areas, Witcher and Naruto/Counter-Strike along the descent/gaming area, and F1 artwork over the car collection. Preserve the cozy timber framing and clear camera/door/rail corridors.
- User immediately requested removal of every white inner border. All prints now fill their frames edge to edge; match physical frame proportions to source images, and do not add captions or mats. White areas that belong to source illustrations are distinct from generated borders.
- Use reusable artPrint with local URLs and asynchronous readiness. Preserve source credits, actual pixel dimensions and ownership; a filename containing 2x is not proof of resolution. The Witcher wallpaper has a native 3840 × 2160 master and a smaller runtime copy; other supplied covers are 600 × 900.
- Artwork replacements do not resolve the outstanding user reports about doorstep flicker/doorway extras. Keep those issues open until matched and reproduced. New artwork placements await user review.

### First cellar flight side enclosure (2026-10-10)

- User requested closing the empty space beneath the left side of the first basement stair. Inspection identified the open pocket below the north display ledge, on the left while descending the first flight.
- `plan.basement.sideEnclosure` owns its bounds: X 1.20–4.54, front Z -3.35, back Z -4.77, wall thickness .10 m and ledge thickness .18 m. The front panel and west return stop beneath the existing ledge and extend to basement floor. Wallpaper and painted lower panels reuse wallCovering. No new exposed floor face is added.
- Keep enclosure structure behind the ledge edge, outside BOTH switchback walking widths; closing a void must not reinstate the former solid stair supports that blocked lower-flight headroom. Stairs, camera route, posters and room allocations remain unchanged.
- `verify-cellar-side-enclosure.mjs` first reproduced ten open probes; after repair it finds zero open probes and zero sampled camera/enclosure conflicts. Two inspection angles were reviewed. Build and 240 original-source hashes pass. This closes the identified pocket only; unrelated earlier visual reports remain open.
