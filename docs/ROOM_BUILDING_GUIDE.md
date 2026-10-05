# Canopy v2 - living room-building guide

Updated 2026-10-05. This file governs the independent Canopy v2 copy. The original project's lessons and history are preserved in [BASELINE-GUIDE.md](canopy-v2/BASELINE-GUIDE.md).

## Approved direction

Preserve the cozy inhabited-tree identity and generalist story, with released products early. The complete new journey is ground-floor introduction/collection/mobile, hobby gallery, sheltered right-side exterior staircase, upstairs workshop, separate gaming room, and hearth/contact. The user approved rearrangement only in an independent copy; never change the original project.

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
- Shared-topic rooms need agreement; workshop pairing and hobby collections are approved, while gaming/hearth remain separate.

## Current state and verification

The independent source/assets copy and baseline browser match are verified. The original hashes remain unchanged. Upper rooms and the exterior ascent are implemented. Initial browser tour, details, reverse travel and portrait framing pass. QA found and repaired a discontinuous raw trunk-derived curve, canopy/door clearance, foliage crossing the ascent, heading trim and a gaming window sill crossing monitors. Final layout/isolation/geometry/enclosure/review-regression/browser checks pass. A fresh reviewer checked the new door sweeps and inspection limits. Contact plaque occlusion, visible encoding and clear rail width were corrected. The source copy remains independent and all 240 original hashes match. Visual approval by the user remains pending.

Current checks: npm run build; npm test (canopy layout/isolation/geometry/browser); npm run test:legacy; npm run test:room; npm run test:components. Captures and reports stay in test-results. Tests are bounded evidence, not a guarantee about all angles or all GPUs.

## Decision log

- 2026-10-05: User approved a complete separate version and cozy/sheltered upward exterior stairs. Copied all required working files including untracked work, created a standalone baseline commit and hash manifest, and installed independent dependencies. The original was not modified.
- 2026-10-05: Upper floor uses the existing main footprint with workshop front, gaming rear-right and hearth rear-left. New apertures take precedence over inconsistent generated-image windows. The outdoor stair curve uses a smooth envelope around the irregular trunk; camera and treads share it.
- 2026-10-05: Windows and trim were adjusted to clear exhibits. Foliage in the new eye corridor was pruned without clearing the forest. The full-stack source story remains separate from systems architecture. Hearth contact links resolve against the new project root.

Update this guide and the appropriate room/component README in the same change as a decision, reusable lesson or verified repair. Record limitations honestly and verify original hashes before every handoff.

- 2026-10-05: Final review repairs verified: the contact invitation now stands on the mantel clear of windows; text encoding is corrected; measured inner rail clearance is approximately 1.153 m. There are 1,800 successful upper-room seam probes and no sampled camera/floor conflicts. The climb remains open between covered landings, following the chosen option.
