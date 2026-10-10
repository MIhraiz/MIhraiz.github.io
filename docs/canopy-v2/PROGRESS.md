# Execution ledger — plan: docs/canopy-v2/PLAN.md

Approved in-chat plan is the binding spec, persisted in PLAN.md. Execution is inline with a fresh final review. The user explicitly requested a separate full copy; its standalone repository satisfies workspace isolation and includes previously untracked source/assets.

Pre-flight: layout feeds exterior staircase, room builders and camera; all use the same floor/door transforms. Renderer is copied rather than imported from original. Contact/product content comes from the copied index.html.

Task 1: copied 240 files / 175139061 bytes, all SHA-256 hashes equal, manifest saved. Independent dependencies installed. Baseline commit created on canopy-v2. Baseline build passed (existing Three.js chunk-size warning). Browser baseline and ports next.


Task 1: complete — baseline browser metadata match, isolated baseline commit, independent ports and build verified.
Task 2: complete — RED route ended at 1.90; GREEN upstairs layout and continuous ascent at 2.60. Raw bark profile had a discontinuous corner; staircase now uses a smooth enclosing Bezier derived from sampled trunk clearance.
Tasks 3–5: initial implementation complete; full browser tour/dialogs/reverse/narrow pass. Task 6 visual QA active: prune leaves in exterior eye corridor; remove heading trim occlusion; move gaming window away from monitors; improve fireplace flame appearance; audit camera geometry. Original remains untouched.

Tasks 3–5: complete — gallery/side porch, supported exterior ascent, three upper rooms, ten-stop UI, contact links and reference comparison implemented. New live scene test was RED before assembly and is now GREEN.
Task 6: geometry RED found canopy/door clearance, heading occlusion and monitor/window collision. Fixed supports/entry centering, removed obstructing vine, adjusted trim/windows; GREEN. Added floor support test, RED at first two stair approach samples; aligned stair start with side exit and eased endpoint camera height; GREEN. Upper envelope: 1800 probes, zero leaks. Active npm test passed. Legacy npm test passed before reassigning package test to the active v2 suite. Original 240 hashes unchanged. Fresh review next.

Final review: fresh read-only reviewer completed. No critical findings. Contact plaque occlusion, visible encoding and clear-width measurement were treated as important user-facing/contract repairs; added verify-canopy-review.mjs, observed RED for all three, fixing in one pass.
Final: Ruling: preserve covered landings with an open forest stretch between them. The user's selected option explicitly specified sheltered landings and the approved physical plan specified covered landings; a continuous stair roof was not requested. Cost if wrong: the user may prefer additional cover after reviewing v2.
Final review limits: subjective visual approval, real-world structural engineering, external services and other GPUs are not certified by this software review. The original source isolation is separately verified.

Task 6: complete - npm test (layout, isolation, geometry/floor, 1800 enclosure probes, review regression, full tour/dialogs/reverse/narrow) GREEN. Review regression RED->GREEN: inner handrail width approximately 1.153 m, contact plaque visible, no corrupted caption/brand text. Build passes with the existing Three.js chunk-size warning. Baseline room regression passes; legacy 3D suite passes. Fresh reviewer independently sampled animated door leaves and inspection limits without collision.
No deployment or original-project mutation. Keep this standalone branch and source copy in place, as explicitly requested by the user.

Final visual repair: writing-desk/left-chair overlap reproduced by bounding-box check (RED), moved the desk to the rear wall and narrowed chair angles (GREEN). Updated final suite includes this regression. No deferred minor findings remain; covered-landing interpretation is recorded above.


## 2026-10-05: corrected entry and floor allocation

The earlier completed implementation was rejected for reversing the intended journey. User confirmed front-right exterior stairs FIRST, entry upstairs, then ground and basement. User chose ground mobile/full-stack and basement gaming/hearth, with a chimney and very little smoke. PLAN.md supersedes the earlier floor plan; commit 179593b preserves the earlier v2 implementation.

Implemented the elevated collection/welcome, new front-right curve and direct forward gaze, stacked internal switchbacks, ground workshop, basement lounge and chimney. Initial visual audit found and repaired solid staircase supports intruding into the lower flight, hardware occupying the entrance, and a south/right cellar sky gap. Read-only review reported no remaining blocking findings. Final build and active regression suite passed. Desktop/narrow tours, details, reverse travel, 2,400 enclosure probes, 297 sampled route poses, smoke/reduced-motion checks and original 240 hashes passed. Component and baseline room-study checks also passed; built-preview tour passed. User visual approval remains pending.

## Ground main door and upper side entrance correction

User retained the original main door and specified external stairs curving around to an upper door on the right side. Implemented the revised curve, actual upper right opening/door, original ground vestibule and approach, enclosed upper front wall, and moved the ground systems bench off the main entry path. Prior checkpoint: 23a6b26. Fresh build, route/geometry/enclosure/smoke/browser checks and baseline room-study checks passed. Original hashes unchanged. Porch overlap found during review was repaired using the exact stair deck-edge vertices.

## 2026-10-10 inhabited-home implementation
User authorized implementation of the discussed domestic rooms and minimal-turn journey, with separate upper/ground and ground/basement stairs. Modest enlargement allowed. HOME-REVISION.md and HOME-PLAN.md govern this change; checkpoint 469b953 preserves the previous geometry. Inline execution, with independent asset research and final review. Existing guide/README brainstorming notes are retained and will be synchronized.

Ruling: use dev 5175 / preview 4175 because 5174 currently serves the user's Flash Store app. Do not terminate that unrelated process. Historical 5174 URLs describe earlier sessions; current review URL is 5175.

Task 1: route test failed before interior-route.js existed, then passed after distinct west/east stairs were built. Full-width test reproduced 6 retained wall/arch conflicts and passes after removing the home-only old left wall wing/arch/support. Curvature test failed at .337m radius then passed after broadening the curve. Eye/floor sampling passed after removing old eave and cutting the rear ceiling slab.
Task 2: domestic components and room grouping implemented; actual browser captures reviewed. Model bone-ownership regression failed (14 foreign bones each) then passed (zero) after SkeletonUtils clone and SkinnedMesh batch exclusion. Figures now render visibly. Default room-study and generic component suites passed during implementation.
Final review: one material finding, old arch/wall headroom across new stair, fixed with the new clearance regression. A preexisting exterior fern inside the floor footprint caused basement ceiling foliage; removed that placement. Imported figures verified CC0 and embedded, furniture supports and chair/table spacing reviewed. No additional blocking finding reported. Final full-suite/build verification in progress.
Ruling: use original CC0 Kenney fantasy miniatures because the named Geralt/Naruto examples lacked accessible verified downloads. Cost: these are deliberately toy-like original characters, not those named likenesses; user may prefer replacement licensed models later.

Final fix pass follow-up: the broadened curve also crossed the top of the ground north wall's old left wing (floor audit failed at progress 1.18/1.19). Replaced that segmented wall with a correctly bounded portal on the east, leaving the entire west stair aperture open through both levels. This is the same retained-architecture defect, now covered by both standing-headroom and walking-height checks.

Descending curved treads use the higher interval endpoint for their top, so the final tread remains a proper riser above the continuous ground floor instead of sharing a coplanar top face with it. Ascending tread behavior is unchanged.

Final verification: npm test PASS (route, 505 width/headroom probes, figure ownership, layout/isolation, camera/floor geometry, 2400 enclosure rays, review regressions and complete browser tour). npm run build PASS; test:components PASS; test:room PASS; built-preview tour at4175 PASS. All 240 original hashes unchanged. Final exterior foundation bearings extend the west bay below its bank/terrain; no runtime navigation or camera change. No open material review finding. New visuals still await user review; no deployment.

## 2026-10-10 warmer stairs, continuous finishes and opening clearance

User reported gloomy cellar stairs, furniture/stair collision, floor flicker/gaps, split wall returns, missing wallpaper and nested doorway trim. Also requested moving the foreground tree back/right. Implemented wallCovering/sconce/doorwayTrim reusable components, full interior finish coverage with arched apertures, furnished warm wood cellar landings, relocated west cupboard, joined return wall and one-owner floor surfaces. Moved the identified tree to X=6.5, Z=18 without changing the camera. Checkpoint before this work: 5536878.

Initial floor regression reproduced 21 duplicate samples, 7 finish dips and 213 storage/stair overlaps. Expanded probes caught additional retained caps/landings. Independent review identified two last strips at the connector and sideboard ledge; reproduced both, then trimmed their common boundary to X=1.20. Latest floor check: zero duplicate surfaces, dips or cupboard intersections. Finish/browser probes: 13 apertures, no blocked openings, fixture mounting gaps, close opening trees or blocked cellar doorway samples. Angled Look around captures reviewed alongside the user's screenshot.

Build passed with the existing large-bundle warning. Final active suite is running. A concurrently run generic component screenshot timed out; rerun it serially before recording final results. Source isolation and final command outcomes will be recorded below. No deployment; visual approval remains pending.

Final route check caught a precise first-flight/halfway-landing seam at progress 2.48. Retained the standard 6 mm tread lip and placed the landing edge at X=3.656; expanded floor probes and the complete camera/floor route check now pass with zero collisions/floor issues. Standing-width headroom also passes (505 rays). Corrected arch-aperture probe uses springHeight when height is absent; all 13 openings remain clear.

Verification limitation: the full npm test attempt stopped at a 30-second screenshot timeout in the decor capture loop. The generic component check also timed out at screenshot capture, including a serial retry; its chained room test therefore did not execute. These are not passing suite results. Ran decor assertions separately with VISUAL_AUDIT=0 (all pass); earlier captured opening, upper finish, landing, doorway and angled inspection views were reviewed. No browser errors/downloads/.bin requests in the successful decor check. All 240 original hashes unchanged; diff whitespace check passes. Final enclosure/build result follows.

Final results: floor ownership/clearance PASS; decor assertions PASS; 505 standing-width headroom probes PASS; camera-route collisions/floor support PASS; enclosure PASS (2,400 rays, zero leaks); final production build PASS with existing chunk-size warning. Full screenshot-suite limitation above remains. Local review: http://127.0.0.1:5175/house-study/. Original untouched, nothing deployed, new visuals await user review.

## Follow-up finish mismatch and ceiling cut

Reproduced 11 incorrect/missing upper-ceiling samples and the plain wall beside full-stack. One measured ceiling now spans the west bay/landing, removing the 60 mm offset and rear opening; its beams reach the enclosure. Removed plain-paper exceptions from exhibit walls. `verify-finish-continuity.mjs` passed: ceiling 0, missing-pattern 0, arch obstructions 0, duplicate floor grid samples 0. Fresh direct-angle/batched screenshots and build pass; 240 original hashes unchanged. Remaining reported doorway extras and staircase floor flicker were not reproduced and are explicitly open; current URL requested for comparison. Do not claim complete resolution of all reported defects. No deployment.

## Internet hobby artwork

Replaced five botanical and three generic hobby prints with downloaded publisher/project images. Added reusable artPrint with local loading, resource ownership, one printed front face and measured wall placement. Initial browser regression failed with zero art prints, then passed with eight loaded images, unchanged source aspect ratios and no browser errors/external requests/downloads/.bin requests. Reviewed developer landing, Witcher turn, Naruto/CS descent, gaming-room and F1 screenshots.

User steering: remove all inner white borders. Removed generated mats/captions and matched the frames to source aspect ratios; added edge-to-edge coverage assertions. Source credits and actual resolutions are retained in house-study/assets/posters/SOURCES.md. Geometry complaints from the preceding task remain open separately. Final border-free verification and build follow.

Final artwork checks PASS: all eight images load locally, all frame/source aspect ratios match, and drawn images cover the complete print face. Five fresh inspection screenshots reviewed, including the border-free Witcher and F1 prints. Build PASS; 240 original hashes unchanged; diff check PASS. Credits added under About this house. No external runtime image requests, browser errors, downloads or .bin requests observed. Local review: http://127.0.0.1:5175/house-study/. Nothing deployed.

## Close the first cellar flight's left pocket

User requested enclosure of the empty space under the left side of the first basement stair. Identified the pocket beneath the north display ledge. Added measured front infill and west return from basement floor to ledge underside, using existing wallpaper/paneling. No changes to stair treads, camera, room allocation or artwork. Regression reproduced ten open probes before the change and passes with zero afterwards, plus zero camera/enclosure conflicts across the cellar route. Before/after first-flight and lower-flight inspection captures reviewed. Build PASS, original 240 hashes unchanged, diff check PASS; no browser errors/downloads/.bin requests. Local review at5175; user visual approval pending. Earlier unrelated doorway/flicker reports remain open.
