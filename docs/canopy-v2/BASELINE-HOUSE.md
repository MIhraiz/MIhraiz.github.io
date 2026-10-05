# The house: collection, mobile workshop and shared systems cellar

Local journey: **http://127.0.0.1:5173/house-study/**. The isolated [collection study](../room-study/README.md) remains available at `/room-study/`.

This entry connects a stream and footbridge, garden, inhabited tree, hinged front door, furnished welcome vestibule, the collection room, mobile workshop and shared systems cellar in one Three.js scene. It shares the collection's renderer, dialogs, comparison controls and component factories. It does not crossfade between room images or reload the page when entering.

## References and the spatial plan

The generated [exterior](../cinematic/assets/production/exterior-4k.webp), [welcome](../cinematic/assets/production/welcome-4k.webp) and [collection](../cinematic/assets/production/products-4k.webp) artwork guide the atmosphere, materials and furnishings. Their openings are not authoritative floor plans. The user explicitly instructed us to adapt inconsistent doors and stairs to a coherent 3D house.

[`layout.js`](layout.js) is the measured plan and camera route, in metres:

| Space | Bounds / connection |
| --- | --- |
| Collection | X −3.45 to 4.04; front wall at Z 6.0; established furniture coordinates retained |
| Welcome vestibule | X −1.85 to 1.85, Z 6.0 to 8.58; furnished passage with the welcome certificate on the front door |
| Front door | Z 8.58, X 0; 1.62 m arched opening; inward-opening leaf hinged on the left |
| Collection portal | Z 6.0, X 0; 1.96 m arched opening |
| Legacy upstairs reservation | X 1.7 to 4.04, Z 3.35 to 5.9; retained metadata, unused by the basement descent |
| Basement workshop | X −3.4 to 4.0, Z −0.75 to 4.75; floor Y −3.1645; switchback reached from the mobile room |
| Approach | 2.1 m wide stones meet 2.1 m wide steps; outdoor ground is 0.52 m below the interior floor |
| Bridge and its approaches | 1.45 m deck and path width; straight paving along Z 15 on both banks; joins the straight house approach at X −1.05 |

The user selected a shared backend/system-design and full-stack basement. Its access is an open staircase opposite the mobile desk, rather than the earlier provisional upstairs reservation. The upper tree windows remain exterior details; their future rooms are not built. Other shared-topic groupings still require agreement.

## Door welcome and continuous entry

The generalist certificate is attached to the front door's hinge group. At logical progress 0.28, the door is closed and the statement is readable. **Read & enter** opens the original About text; closing it or selecting **Enter the house** continues the camera toward the collection while the door opens. Visitors can also scroll onward. There is no timed reading gate, indoor welcome turn or extra stationary waypoint at the threshold. The certificate travels with the door throughout the hinge animation.

The automatic entry uses a 2.4-second glide; ordinary navigation buttons retain their 900 ms response. Wheel or touch input cancels automatic travel so the visitor can resume controlling the journey.

**Deferred door-sign redesign (2026-10-04):** the user finds the certificate too large because it hides most of the door. Leave it unchanged for now. Revisit a small horizontal brass/wood title plaque, a title engraved directly in the wood, or a slim hanging sign. Keep the full story in the existing dialog and retain direct entry after reading; preserve the visible timber, arch, hardware and door silhouette.

## Shared systems cellar

`basement-room.js` builds one warm stone-and-timber room beneath the house. Its floor is at Y −3.1645 and the ceiling at −0.24. A 20-step switchback drops 3.20 m from the mobile room; the exact stair footprint and route are in `layout.js`. The terrain mesh is clipped around the stairwell, with solid landings, foundations, walls, a base floor and handrails. Lanterns light the descent. The previous upstairs clear-zone metadata remains for compatibility; it does not drive this stair.

Two benches share the room while keeping their case-study identities:

- **Services that hold up:** client device, lock/authentication service, shop-service enclosure, event rack and storage drums. Brass connections and restrained moving indicators form an illustrative systems model. Clicking the exhibit or its action opens `#study-backend` from the original portfolio.
- **Whole Product, Built Solo:** separate FlashStore and M&B laptops with an open design notebook between them. The backend stack and connecting cables have been removed from this bench. Its action opens the updated `#study-freelance` case study. Sharing the room does not imply these products use the Baraka architecture.

The two focus views are logical progress 1.74 and 1.90. Shelves, books, plans, storage, stools and the rug leave the central route clear. There are no pretend exterior windows below ground. Generated backend/full-stack artwork remains available for appearance comparison; its original upper-floor windows and layout are not treated as a basement plan.

On 2026-10-04 the user confirmed the stair length is good, then requested an open entrance facing the mobile desk across clear floor space. The mobile-side partition, arch and doorway sign are removed. The first flight now descends east along +X, directly opposite the west-facing desk; no sideways turn is required at the stair entrance. The user explicitly retained the halfway turn. Both flights keep their 2.30 m runs, 1.60 m drops and ten steps; the camera's descent retains its progress interval. The lower connection moves to X 0.65 at the basement's north wall. The enclosing tree, terrain opening, upper floor edges and railings follow the revised footprint.

The post-mobile camera interpolates continuous heading and pitch through the transit points, with shared monotone tangents. This replaces an independent ease-in/out rotation at every waypoint, which made the gaze stop and restart. It preserves the authored viewing directions and right-hand departure while avoiding rotation overshoot. The approach position at progress 1.38 is redistributed to even out its travel speed. Exhibit stops remain intentional; stair length and scroll scale are unchanged.

The former M&B wall frame is now a smaller **Architecture & Design System** statement (0.68 × 0.82 m). Per the user's clarification, its content is a general approach rather than product-specific documentation: clear structure, a consistent visual language and room to evolve. The frame, notebook and **Design notes** plaque open the same accessible principles dialog. It is also available through a button in the full-stack case study. Content lives in `workshop-content.js`; generic physical displays live in `scene-components/editorial-displays.js`.

The basement's opaque structural backing uses square-edged walls extending into the floor and ceiling bearings. The decorative rounded surfaces remain in front of this backing. Rounded floor/wall contacts previously left millimetre-scale openings to the sky; `verify-basement-envelope.mjs --check` probes those junctions explicitly.

On 2026-10-05 the user reported similar gaps on the stairs. The stairwell now has its own square-edged perimeter backing extended beneath the landing slabs and a wider, lower foundation plate. Visible tread shape and route remain unchanged. `node scripts/verify-stairwell-envelope.mjs --check` covers 10,416 perimeter/tread-edge rays across six descent viewpoints, including the mobile floor above the lower landing; the final run reports zero exposed sightlines. Forward/reverse and desktop/narrow captures are saved separately from the basement-room audit.

The Play & Create landing now starts at `plan.mobile.right`, matching the actual mobile floor edge. Its former X 1.35 start left an 18.5 cm unguarded slot between the two upper floors. The revised slab has flush square joins, extends to the stair-side margin and retains the intentional return-flight opening beyond X 3.15. `node scripts/verify-landing-floor.mjs --check` checks floor height across the join, the open descending flight and camera clearance. A sealed outer stairwell alone does not prove that its upper floor is continuous.

## Upper landing collections

`landing-collections.js` furnishes the two ledges flanking the stair entrance, as requested by the user. The north ledge holds three open-wheel scale cars in scarlet, papaya and silver; these are modeled interpretations, not exact team replicas. The south ledge holds an AK-47 Redline / AWP Asiimov-inspired display plus a controller, Android figure and terminal robot. The pair is the stated default while the optional skin-preference question remains unanswered. Skin names are referenced from Valve's [Operation Phoenix collection listing](https://steamcommunity.com/market/listings/730/G18AB1F3004?language=english); all displayed geometry is local and procedural.

The cases stay behind the guardrails and outside the descent. **Look around** at progress 1.335–1.40 lets visitors look left/right while keeping eye movement within 0.16 m, rather than orbiting into furniture. Leaving inspection returns smoothly to the same tour position. Captions/models open short collection details; they do not claim ownership of exact real cars or in-game inventory.

The upper walls now carry three original code-drawn racing, programming and gaming posters above the F1 display. Above the lantern are three headsets on stands, three mice on inclined display mounts, and a miniature retro computer. A separate case above the rifle display holds butterfly and karambit miniatures. The additional wall displays were requested on 2026-10-05. All content remains local, procedural and mounted within the room; no new scroll stop is introduced.

## Mobile workshop

The mobile workshop occupies X −3.32 to 1.165 and Z −4.765 to −.77, reached through the collection's existing rear arch at X −2.1. It adapts the [mobile reference](../cinematic/assets/production/mobile-4k.webp): a real window above a workbench, Android figure, shared Kotlin module, iOS device, connecting cables, shelves, books, plants, stool and storage chest. Its table runs along the window wall, leaving the doorway clear.

The three exhibit plaques and the section action open the original `#study-mobile` case study, preserving its development-status distinctions. The isolated room study retains its original nook; the connected house replaces and enlarges that nook for the mobile room. Exterior shrubs are excluded from the enlarged footprint so leaves do not enter through the walls.

The shelf labels read **Jetpack Compose**, **Koin & Ktor**, and **Offline-first**, from top to bottom. The shelf assembly is 70% of its previous size. Its books, lamp, ivy and plaques share that parent transform, preserving their mounting and grounding. The shelves stay on the north wall; the adjacent east partition is removed for the open stair connection.

The window's west-facing view has its own planting in `woodland-layout.js`: 12 additional trees with lower crowns and four undergrowth groups beyond the stream. They are placed outside the room-clearance area and reviewed from the actual room camera. The existing sky has a clearer blue gradient and light cloud variation, with glimpses retained between branches.

The shared clear-glass material suppresses specular/environment highlights from invisible fill lights. A point-fill reflection previously looked like an unattached light in the forest; removing that highlight preserves the interior illumination and clear exterior view.

## Construction and interaction

- The main tree, roots, branches, canopy, shrubs, grass, stone path, steps, garden beds, tomatoes, cucumbers, roof shingles and moss are modeled geometry. Ferns use the existing cached local embedded glTF asset.
- The house is enclosed by a continuous thick tree shell, with openings for the real entrance and windows. Its radius profile clears the existing room volumes. The attached side roof and its wall closures share one slope and bearing height. Continuous masonry backs the separate plinth stones, and solid fill supports each entrance tread.
- The stream occupies a cut in the terrain with its bed below the waterline. Three.js Water renders scene reflections and animated ripples; reduced motion freezes the ripple time. Rocks and plant exclusions define the banks. A 3.8 m arched wooden footbridge spans the channel, with a stone connection to the approach path.
- `stream-layout.js` shares the water/bank centreline. The stream spans Z −38 to 44, extending 26 m farther upstream than the previous version, with a wooded bend starting behind Z −8. The terrain extends along the full reach; new bank rocks and shrubs follow it. Upstream tree positions clear the revised channel, while the bridge reach stays fixed. The finite water endpoints are outside the opening camera view or occluded by the distant terrain/woodland in sampled checks.
- Bridge paving shares the deck width, follows its axis and gently meets the deck height over solid foundations. The house path is straight and retains its separate 2.1 m width to match the entrance steps. Vegetation exclusions keep those walkways clear.
- The opening camera glides directly from the establishing view to the front door on one cubic curve, rather than following each bridge/path corner. `camera-path.js` samples by distance, gently reduces speed near the door and matches position, tangent and speed into the entrance. The gaze settles on the door-mounted statement, then follows the opening into the collection without an indoor welcome turn.
- A procedural sky and rolling hills form the distant background. No additional tree belts are added; the existing near woodland is retained, with lighter distance fog. The camera's far plane includes the sky and distant scenery; there is no exposed flat-colour world edge in the reviewed views.
- `woodland-layout.js` adds 66 individually placed woodland trees: 24 behind the house, 14 to the left, 16 to the right of the opening view and 12 along the mobile window's sightline. Heights range from 5.6 to 16.8 m, with varied trunk widths and irregular spacing. They use the existing branched tree component with individual leaves and follow the local terrain, leaving the house, stream, paths and camera approach clear. This is separate from the sky-and-hills backdrop.
- Windows and the two doorway openings are actual apertures. The front door rotates around a persistent hinge and is fully open before the camera crosses the threshold; it closes progressively on reverse scrolling.
- The welcome certificate is a modeled frame and high-resolution parchment surface mounted on the front door. Its text comes from the personal statement's ideas and opens the original `#about` content when clicked. It is not a claim of an awarded qualification.
- The console, lamp, books, plant, bench and folded throw keep the vestibule furnished and its centre clear. The camera now passes through directly.
- The original room's excess floor planks are cropped at the connected house boundaries, with a separate threshold at the collection portal. This adjustment is only enabled for the enclosed-house assembly.
- Native scroll travel is 760vh for eight stops. Logical progress spans 0–1.90; each logical unit still uses 400vh of native travel. The mobile room remains at 1.30, and the basement extends the route afterward. The new door-welcome sequence refines the opening route without compressing the later rooms. Buttons follow the same physical route; narrow-screen navigation scrolls horizontally.
- Transit points use continuous cubic tangents rather than separate stops. Stair turns use smooth viewing rotations, and the terrain, railings and room connections are checked along the route. Reduced motion freezes the stream and model indicators.
- **Look around** permits small bounded changes around each view. **Compare artwork** selects the exterior, welcome, collection, mobile, backend or full-stack reference according to the current location and restores the location afterward. Details support Escape and focus return. Closing the front-door story additionally continues into the house. Reduced-motion preferences are retained.

## Shared implementation

[`scene-components/entrance.js`](../scene-components/entrance.js) supplies portal walls, hinged doors, lanterns and certificates. [`scene-components/landscape.js`](../scene-components/landscape.js) supplies trees, shrubs, roofs, flagstones, ground cover and kitchen gardens. They receive their palette and placement from the caller. The new palette in `materials.js` reuses the existing CC0 bark, ground, plaster and wood maps.

[`scene-components/tree-home.js`](../scene-components/tree-home.js) adds profiled hollow trunk shells, tapered roots/branches and footbridges. [`scene-components/stream.js`](../scene-components/stream.js) adds reflective water along a caller-provided channel centreline. Water is kept out of static batching and its reflection callback skips the normal/occlusion override render.

[`scene-components/stone-walk.js`](../scene-components/stone-walk.js) handles straight paving in its own travel coordinates, with consistent width and sloped foundations. [`scene-components/forest-backdrop.js`](../scene-components/forest-backdrop.js) provides only the distant terrain and sky.

Asset provenance: [material sources](../cinematic-v2/assets/materials/sources.json), [embedded model sources](../public/cinematic-v2/models/sources.json). All runtime buffers remain embedded; there is no model export action or separate `.bin` request. The artwork masters are upscaled 4K references, not native 4K scans or a reconstructed photogrammetry model.

M&B is a launched product at `https://mandb.ps`, confirmed by the user on 2026-10-04. The collection now has six products, with an M&B laptop beside FlashStore and Baraka PoS on the lower shelf. The draft laptop remains in Taking shape under **E-Commerce**. M&B's screen uses a local text badge with the user-supplied name and the live site's Arabic wordmark/colours, documented in the [product asset manifest](../3d/assets/sources.json); it is not an invented official logo.

The narrow-screen published-products view eases farther back around its focus stop to include all three laptops. Full-stack rolled plans sit on the upper shelf, keeping the M&B keyboard and screen clear.

The published-products shelf label is **FlashStore**, without `.ps`, per the user's 2026-10-05 wording change. Its product name, URL and case study retain their existing identity. The first room's window chair moves 0.35 m inward along +X, giving approximately 0.119 m clearance from the complete frame/sill and 0.324 m from the side table in the placement check.

## Review

Run `npm run build`, then `node scripts/inspect-house-study.mjs` for production screenshots of the exterior, door welcome, threshold, collection views, mobile workshop, stair descent and both basement exhibits, including narrow-screen views. Captures and reports are under `test-results/house-study/`.

`npm run test:house` uses Playwright to check native scroll response, intermediate hinge angles, the unchanged scene/door identities, door-mounted certificate picking, story-close-to-entry continuation, reference return, all eight stops, reverse door movement, narrow layouts, matching stone/step widths and their junction, the stair reservation, and sampled camera clearance from modeled architecture/furniture. It records frame timing for that machine and browser; those timings do not establish performance on other devices. The route clearance check excludes outdoor vegetation and is not full collision physics or a guarantee about all inspection angles.

It also probes the roof bearing, entrance upper side, foundation backing and all four stair supports for solid geometry; samples riverbed depth below the water; and checks that the hollow tree and bridge components are present. These are targeted checks of the revised joints, not a claim that all possible surfaces or viewpoints have been exhaustively tested.

Bridge-path checks measure both approaches at 1.45 m across travel, verify every stone stays on the bridge's straight axis, and confirm the foundations. The background check confirms there are no added distant tree belts; desktop/mobile captures provide the separate visual review of the horizon.

`node scripts/verify-house-stream.mjs` checks the extended riverbed depth, unchanged bridge centre, endpoint visibility across 61 opening-camera positions, forward/reverse travel, desktop/narrow views and the mobile window. These are bounded route checks, not a claim of infinite terrain.

The arrival checks sample 200 positions for forward progress without intermediate stops, limit adjacent heading changes, and compare tangent and speed on either side of the doorway join. The opening glide is cinematic camera travel, not a walking avatar constrained to the bridge paving.

`node scripts/verify-house-camera.mjs` checks heading/position velocity continuity at the post-mobile joins, right-hand departure without reversal, and preservation of waypoint directions. This measures route continuity; browser motion review and clearance checks remain separate requirements.

Mobile checks verify three grounded exhibits, unobstructed plaques, case-study picking, reference comparison, a continuous route through the arch and a nonzero, continuous transit speed after the welcome stop. The local desktop profiling before these changes showed approximately 16.7 ms frame intervals through the doorway; it did not reproduce a frame-rate drop, so the correction targets the measured stop/start route behavior and uneven rotation rather than claiming a universal GPU fix.

Use the [living room-building guide](../docs/ROOM_BUILDING_GUIDE.md) for cross-room decisions and status. Visual fidelity to the generated artwork still needs the user's review; geometry and browser checks do not imply visual equivalence.
