# Canopy v2 implementation plan

Approved in conversation on 2026-10-05. Work only in this standalone copy; the original is the fallback.

## Intent and constraints
- Full rearranged house, cozy inhabited-tree spirit, released products early.
- Ground: original arrival/welcome/collection/mobile; flat collection gallery; real side exit.
- A sheltered partial curved exterior stair on the right: 1.15 m clear width, 26 steps, 4 m rise.
- Upper floor Y 4.0355, 3.05 m headroom, existing main-house footprint. Workshop front, gaming rear-right, hearth rear-left; genuine connecting doors.
- Shared workshop preserves systems and independent full-stack exhibits; exact title Whole Product, Built Solo. Gaming has PC, two monitors and chair; hearth supplies contact/CV.
- Continuous scroll and animated doors, no image swaps or dark transitions. Keep progress through 1.30; ascent 1.48–1.82, systems 1.98, full-stack 2.14, gaming 2.36, hearth 2.60. 400vh per logical unit.
- Original 5173/4173; independent copy 5174/4174. No deployment. Embedded model buffers, hidden helpers, no .bin requests.
- Existing generated art is appearance guidance only. Door-sign redesign remains deferred.

## Tasks and interfaces
1. Preserve working source/assets including untracked work. Hash manifest, standalone baseline commit, independent dependencies and ports; initial matching build/browser.
2. Layout + curved stair: plan.upper rooms/openings and stair curve shared by mesh and camera. createCurvedStaircase(context, {curve,width,steps,parent}) returns root, walkingCurve and entry/exit; no portfolio data in factory. Tests require rise, treads, continuous route and original opening preserved.
3. Ground gallery/exterior: remove basement from active assembly; restore solid terrain; side portal/tunnel through bark; curved stair, landings, canopy supports; preserve forest/stream and relocate only obstructions.
4. Upstairs: independent workshop, gaming and hearth builders share plan and kit; each returns root/components/objects/ready/optimize/dispose. Real wall openings, grounded furniture and reusable gaming/fireplace components.
5. Journey UI: ten stops, safe inspection and comparison, original claims in dialogs, genuine contact links, no auto downloads. Responsive framing and reduced motion.
6. QA: build, unit geometry/route checks, real browser tour both ways, narrow views, doors/dialogs, grounding, room/stair enclosure and camera clearance, no requests for .bin. Verify original hashes unchanged and conduct fresh whole-change review.

## Acceptance
Both local versions work independently. All rooms and exterior ascent are navigable in one scene, with no exposed voids, furniture collisions, clipped labels, false released-work claims or cross-project imports. Docs distinguish verified fixes from pending user visual approval.
