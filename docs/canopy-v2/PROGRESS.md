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
