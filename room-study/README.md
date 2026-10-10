# The collection — one-room reconstruction study

Local entry: `/room-study/`.

The [shared room-building guide](../docs/ROOM_BUILDING_GUIDE.md) records the lessons from this study, established user preferences, open issues and review process for future rooms. Update it alongside relevant implementation changes; this README contains the room-specific details.

The target is the [approved product-room artwork](../cinematic/assets/production/products-4k.webp), rather than the earlier procedural house. The scope is one modeled room, a shallow connected nook visible through its arched doorway, and three short camera stops. The original versions are preserved separately.

## Geometry and reference use

- The cabinet has depth, a back of separate boards, moulded rails and crown, inset base-cupboard doors and hardware. The phones and laptops have geometry for their bodies, screens, supports, hinges, bases and keyboards.
- Six launched products are displayed. The lower shelf carries FlashStore, M&B and Baraka PoS laptops, each within the shelf bounds; its lamp moves to the upper shelf. The Taking shape laptop is labelled **E-Commerce**, alongside Omailo and Onfinity. M&B's launch and URL were confirmed by the user on 2026-10-04; its local text badge follows the live site's wordmark/colours and is documented in the asset manifest.
- The published shelf reads **FlashStore** without `.ps` (2026-10-05); product details and destination URL are unchanged. The window-reading chair is shifted 0.35 m into the room, preserving its orientation and side-table relationship. Placement checks include the full window frame/sill bounds and require at least 0.10 m clearance.
- The prototype shelf is a separate modeled wall fixture. Draft device frames have actual openings; they are not pictures of devices. Its dedicated **Taking shape** stop lasts through the end of the scroll, with an explicit details button.
- The walls, doorway, open door, window frames, adjoining nook, chairs, stool, books, jugs, lamp and rug are geometry. The chairs use the detailed local upholstered wooden-chair asset, normalized and grounded by a reusable model component. Bounded orbiting changes perspective and occlusion.
- Selected local wood surface regions from the approved artwork are used as UV-mapped material textures. They include some baked appearance from that image. Dynamic lighting and ambient occlusion are also used. This is not an assertion of physically accurate reconstruction from one view.
- The complete room image is only displayed in the clearly labelled **Compare artwork** mode. It is not a backdrop in the 3D renderer.
- Hidden faces, room dimensions and the adjoining nook are modeled interpretations. The proof should be assessed against the reference; visual equivalence has not been established.

Surface maps also reuse the existing [CC0 material set](../cinematic-v2/assets/materials/sources.json). Chair provenance is in the [existing model manifest](../public/cinematic-v2/models/sources.json); runtime loads its embedded-buffer package. Product icons are the same [local original marks](../3d/assets/sources.json) already used by the portfolio. Room content is read from the original `index.html`; no separate project claims have been invented.

## Shared components

The room is assembled using [scene-components](../scene-components/README.md): chairs, generic model assets, mounted nameplates, cabinets, wall shelves, devices, props, arches and windows. Materials, asset URLs, text, dimensions and positions come from the caller. The component package has no dependency on this room or the portfolio. Component groups remain movable after static optimization.

Labels use larger solid plaques with shelf-provided mounting coordinates. Each is one mesh with text mapped to its front face, depth tested, filtered and kept readable independently of the warm scene lighting. Each product plaque is clickable as well as its device.

The approved warm wood finish is retained on shelves and crown mouldings. Labels attach to a continuous flat fascia. Devices, cabinet-top objects and books use the shared `placeOnSurface` helper instead of estimated height offsets.

Seating roles are defined in `layout.js`: the window and right-side reading chairs face into the room, the nook chair faces its desk, and the side table sits beside the window chair. The right chair leaves approximately 1.1 m between its bounds and the cabinet front. The doorway lane and guided camera route stay clear.

## Interaction

Scroll through **The room → Out in the world → Taking shape**, or select a stop. Select **Look around** to orbit within the room, with distance and angle bounds that avoid moving through the furnishings. **Compare artwork** toggles the original reference image; returning restores the previous stop. Product clicks and the explicit section buttons open native dialogs. Escape closes details.

There is no download/export button or file-save action. Verification uses browser contexts with downloads disabled and records any attempted downloads as failures.

The scroll spacer is 240vh, giving 140vh of actual scroll travel (previously 230vh). The camera moves from the first scroll at either end; the completed-products view has a short hold from 49% to 55% progress. Camera damping is 14/s, and stop-button transitions take 900 ms. All three destination compositions remain unchanged. The room test exercises a 120 px wheel movement forward from the start and backward from the end with normal smoothing enabled.

## Verification

`npm run build` builds the separate entry. `node scripts/inspect-room-study.mjs` records all three scene views and checks browser/asset errors. `node scripts/verify-room-study.mjs` checks navigation, model geometry, details, product picking, orbit movement, reference toggling, mobile layout and no downloads. Art review screenshots remain in ignored `test-results/room-study/`.

`npm run test:placement` adds Playwright views from both sides, measured seating clearances, chair orientation, device contact with each shelf and ray checks that every plaque has a supporting board immediately behind it. Its before/after screenshots and report are in `test-results/chair-placement/`.

## Geometry overlap correction

Cabinet rails and posts, prototype-shelf uprights, arch caps and window frames now use fitted joints. Both rectangular window walls use a continuous wall component with real apertures. The small stool's books are stacked from their measured bounds. These changes preserve the warm shelf finish and correct shared geometry rather than hiding it with draw order or lighting.

`npm run test:geometry` inspects the procedural geometry before batching (`?audit=1&unbatched=1`). The 2026-10-02 diagnostic went from 126 overlap records to 42 reviewed hidden construction contacts, with no remaining unreviewed records. The remaining contacts are below the floor/ground, within the ceiling, or at beam ends enclosed by side walls. Imported models, curved surfaces and nearly coplanar layers are outside this diagnostic's coverage; motion review and user feedback still matter. Results are in `test-results/coplanar/audit.json`. Revisit its exemptions if architecture or camera bounds change.

## Edge rendering

Desktop uses up to 4× multisampled offscreen colour buffers and up to 2× drawing resolution, capped at roughly 8.3 million pixels. Every post-processing pass uses the exact integer drawing-buffer size. This prevents the unsmoothed, stair-stepped silhouettes that remained when antialiasing was enabled only on the default canvas framebuffer. Mobile retains native canvas antialiasing, at up to 2× pixel density.

`npm run test:rendering` checks buffer sampling, pixel-grid alignment at 100% and 125% display scaling, one-mesh plaques, the restored shelf finish and orbit views. `python scripts/check-edge-coverage.py` compares actual edge coverage from a controlled slanted solid rendered through the old and corrected pipelines. Screenshots and measurements are under `test-results/edge-rendering/`. These rendering checks supplement spatial and temporal tests; an unobstructed, motionless label can still have visibly aliased edges.

The connected house opts into buildRoom({homeLayout:true,rightDoor}) for domestic furniture, a west stair aperture and its adjusted back wall. The standalone room-study defaults remain unchanged.

The house additionally passes `ceilingBounds: {left,right,back,front}` from its measured layout. One ceiling spans the collection, west bay and upper stair landing; beams reach its bearing walls. Omitting this option preserves the standalone trial's ceiling footprint and bevel.
