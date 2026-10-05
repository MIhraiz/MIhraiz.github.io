# Canopy v2 house

Local: http://127.0.0.1:5174/house-study/ - Built preview: http://127.0.0.1:4174/house-study/
Preserved original: http://127.0.0.1:5173/house-study/

## Journey

Garden - door welcome - collection/shipped work - Taking shape - mobile - hobby gallery - sheltered exterior ascent - systems - Whole Product, Built Solo - gaming - hearth/contact.

The original approach and floor positions through progress 1.30 are retained. The former basement stair area is a continuous gallery at Y 0.0355 with a genuine side doorway. The main tree contains a new upper floor at Y 4.0355, ceiling Y 7.0855. Its footprint is X -3.45 to 4.04, Z -0.77 to 6.0. Workshop: front half; gaming: rear-right; hearth: rear-left. The upper front-right porch enters the workshop; interior arches connect gaming and hearth.

The exterior staircase shares its smooth, trunk-clearing curve with camera travel. It has 26 supported treads, 1.15 m clear width, railings, root supports and sheltered lower/upper landings. The entry and exit camera height ease onto the incline. Trees retain their density; only foliage/vines obstructing the new viewing corridor are pruned. New doorways and windows are actual shell apertures.

Stops: 0 garden, .28 welcome, .65 collection, .832 shipped, 1 Taking shape, 1.30 mobile, 1.98 systems, 2.14 full-stack, 2.36 gaming, 2.60 hearth. The exterior ascent is 1.48-1.82. Native travel remains 400vh per logical unit (1040vh total). Transit rotations share continuous tangents; reverse scrolling traverses the same scene. Doors animate continuously. No transitions use black frames or room-image swaps.

## Content and furnishings

- The welcome statement remains on the front door; its size redesign is deferred.
- Six products, including M&B beside FlashStore. E-Commerce remains the draft laptop.
- The gallery keeps F1, CS-inspired skin/knife displays, figures and original code-drawn posters. Hardware collectibles move to the gaming room.
- The upstairs workshop keeps distinct systems and full-stack stories, independent product laptops, a design notebook and a generic principles frame.
- Gaming: wall-side PC, dual displays, modeled gaming chair, hardware collection, books and plants. Screens illustrate learning; no released game is claimed. Details use the original Unity/C# case study.
- Hearth: lit fireplace with procedural flame animation, two chairs, coffee table, writing desk, a clickable mantel invitation, forest windows and a framed existing exterior-reference image. Contact details come from the original portfolio, with working mailto/social/CV targets.
- Reduced motion freezes stream and fire animation. Inspection and artwork comparison restore the tour location. Desktop and portrait framing are adjusted without putting the camera through walls.

## Implementation and checks

`layout.js` and `exterior-route.js` define spatial/route data; `tree-profile.js` provides shared trunk clearance. `ground-gallery.js`, `exterior-stair.js` and `upper-floor.js` own the new assemblies. Shared curved stairs, gaming setup and fireplace factories live in scene-components and receive their palette/placement from callers.

Use `npm test` for active v2 checks and `npm run build` for all entries. Tests cover route/height continuity, source isolation, scene presence, dialogs/contact targets, reverse and narrow travel, sampled eye/floor clearance, headings and monitor occlusion. Captures are under test-results/canopy. The baseline room/prototype checks remain available; older basement-specific diagnostics document the preserved baseline and are not acceptance tests for v2.

Visual fidelity to the generated artwork is a modeled interpretation awaiting user review. Build warnings about the large Three.js chunk remain. No deployment is authorized.
