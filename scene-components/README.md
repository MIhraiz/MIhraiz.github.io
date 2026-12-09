# Reusable Three.js scene components

Follow the [shared room-building guide](../docs/ROOM_BUILDING_GUIDE.md) for geometry joins, mounting, rendering diagnosis and visual review. Keep this API reference and that guide synchronized when shared behavior changes.

`createSceneComponents()` builds local-space furniture, displays, labels, props and architectural details. This package imports Three.js and its own modules only. It contains no portfolio content, route names, image paths, DOM selectors, camera setup or lighting setup.

All dimensions are metres. Components face local **+Z**, use **+Y** as up, and accept a parent and position. Their groups remain independently transformable after optimization.

```js
import {createSceneComponents} from './scene-components/index.js';

const components = createSceneComponents({
  root: anotherRoom,
  materials: materialPalette,
  manager: loadingManager,
  seed: 42,
});

const shelf = components.wallShelf({
  width: 1.5,
  depth: .42,
  levels: [0, .55, 1.1],
  position: [1, 1.2, -2],
});
const mount = shelf.shelves[1];

components.nameplate({
  text: 'A different project',
  width: .62,
  height: .105,
  parent: shelf.root,
  position: [0, mount.centerY, mount.frontZ],
  detailId: 'project:example',
});

components.chair({
  assetUrl: localEmbeddedModelURL,
  height: 1.12,
  position: [-1, 0, 1.5],
  yaw: .25,
});

const device = components.laptop({ product, parent: shelf.root });
device.position.set(0, 0, -.02);
components.placeOnSurface(device, { surfaceY: mount.topY });

await components.ready;
components.optimize(); // Keeps nested component groups and clickable parts intact.
// On teardown:
components.dispose(); // Caller-supplied palette materials remain owned by the caller.
```

## Factories

| Factory | Configurable inputs | Result |
| --- | --- | --- |
| `chair` | `assetUrl`, `height`, `position`, `yaw`, `parent`, `name` | Grounded chair group; instances share a cached asset |
| `modelAsset` | `url`, `height`, `position`, `rotation`, `parent`, `name` | Normalized, independently placed glTF instance |
| `nameplate` | `text`, `width`, `height`, `position`, `rotation`, `clearance`, `depth`, colours, font, backing material, `detailId` | One solid, lit engraved plaque; its canvas keeps the plaque proportions and text is drawn once fonts load |
| `swatchFan` | `position`, `rotationY`, `colors` (required), `spread`, `length`, `width`, `detailId`, `parent` | Upright fan of paint-chip slats on a brass pivot; place it on a measured surface |
| `cabinet` | `position`, `parent`, `width`, `height`, `depth`, `levels` | `{root, shelves, crown}` with shelf and crown-top mounting data. `levels` is an optional list of `{name, y, depth}` boards in unscaled cabinet units; the default (`DEFAULT_CABINET_LEVELS`) is `lower` 1.24, `upper` 2.22 and `top` 3.30. The highest must be named `top` (the crown sits on it), the lowest must be at or above the 1.24 base, and boards (.14 thick) must leave a gap. `shelves` is keyed by these names. The clear width between uprights is 3.18 |
| `wallShelf` | `position`, `parent`, `width`, `depth`, `levels`, `thickness` | `{root, shelves}` with one mount per level |
| `shelfBoard` | `position`, `parent`, `width`, `depth`, `thickness`, `material` | One solid board and its measured `{topY, centerY, frontZ, backZ}` |
| `phone` | `product: {name, icon, accent, caption}`, `width`, `height`, `position`, `parent`, `draft` | Complete phone or hollow prototype group |
| `phone` display options | Optional `display: {title, subtitle, background, foreground}`, `caseMaterial` | Text mapped directly to the screen; generated screen resources owned by the kit, supplied case material owned by the caller |
| `laptop` | `product: {name, icon, accent, caption}`, `position`, `parent`, `draft` | Hinged laptop or hollow prototype group; use group scale for variants |
| `book` | `position`, `size`, `color`, `parent`, `lying` | Bound book group |
| `jug`, `plant`, `stool`, `lamp` | `position`, `scale`, `parent` | Furnishing group |
| `ivy` | `position`, `length`, `parent` | Seeded trailing foliage group |
| `arch` | `position`, `radius`, `springHeight`, `parent` | Framed opening |
| `window` | `position`, `width`, `height`, `rotationY`, `parent` | Glazed, framed window |
| `wall` | `position` (base centre), `width`, `height`, `depth`, `openings: [{x, y, width, height}]`, `rotationY`, `material`, `parent` | One solid wall with rectangular apertures; opening centres use wall-local coordinates |
| `portalWall` | `position`, `width`, `height`, `depth`, `openingWidth`, `openingX`, `springHeight`, `windows`, `material`, `parent` | One wall with an arched opening to its base and optional separate rectangular windows |
| `hingedDoor` | `position`, `width`, `springHeight`, `material`, `openAngle`, `parent` | `{root, pivot, setOpen(fraction)}`; persistent inward-opening arched door leaf |
| `certificate` | `position`, `rotationY`, `title` (lines), `eyebrow`, `lines`, `name`, `subtitle`, `seal` text or `sealImage` URL, `detailId`, `parent` | Framed, clickable parchment statement; all text and identity supplied by caller |
| `lantern` | `position`, `scale`, `parent` | Modeled brass/iron lantern and local light |
| `roof` | `position` (ridge centre), `halfWidth`, `rise`, `length`, `sides` (default `[-1,1]`), `parent` | Pitched surfaces with individual shingles, moss, fascias and ridge; pass one side for an attached sloping roof |
| `flagstone` | `position` (base), `width`, `depth`, `height`, `material`, `parent` | Beveled stone whose final bounds match the requested dimensions |
| `tree` | `position`, `height`, `radius`, `canopyCount`, `hero`, `parent` | Tapered trunk/branches/roots with instanced individual leaves |
| `shrub` | `position`, `radius`, `height`, `count`, `parent` | Instanced leaf clusters |
| `groundCover` | `bounds: [minX,maxX,minZ,maxZ]`, `count`, `groundY`, `heightAt(x,z)`, `exclude(x,z)`, `parent` | Instanced grass, sampled on caller-supplied terrain and excluded from walkways |
| `kitchenGarden` | `position`, `parent` | Paired raised tomato/cucumber beds with supports and modeled produce |
| `treeHome` | `position`, `height`, `radiusAt(angle,y)`, `openings: [{angle, halfAngle, bottom, top}]`, `omit(angle,y)`, `thickness`, `parent` | `{root, surfaceAt(angle,y)}`; hollow trunk with inner/outer skins and closed aperture edges |
| `branch` | `position`, `points`, `radius`, `tip`, `material`, `parent` | Tapered root or branch along a 3D curve |
| `footbridge` | `position`, `length`, `width`, `rise`, `parent` | Arched plank deck, curved support beams, railings and abutments |
| `stream` | `centerAt(z)`, `zStart`, `zEnd`, `width`, `waterY`, `parent` | `{root, water, setTime(seconds)}`; reflective water ribbon; caller must carve the terrain below it |
| `stoneWalk` | `from`, `to` (XZ pairs), `width`, `startTop`, `endTop`, `groundY`, `thickness`, `maxStoneLength`, `gap`, `parent` | `{root, stones}`; straight paving measured across travel, with a solid sloping foundation |
| `forestBackdrop` | `position`, `parent` | Procedural sky and distant hills only; include its 150 m sky radius in the camera range |
| `workbench` | `position`, `rotationY`, `width`, `depth`, `height`, `parent` | `{root, surface}`; drawer bench with turned legs, lower shelf and measured mounting surfaces |
| `androidFigure` | `position`, `scale`, `material`, `parent` | Supported three-dimensional Android figure; generated default material owned by the kit |
| `moduleBlock` | `position`, `color`, `parent` | Rounded module enclosure with side ports; labels/content are supplied by the room |
| `serviceUnit` | `position`, `width`, `height`, `locked`, `parent` | Service enclosure with side ports and a lock or status indicator |
| `queueRack` | `position`, `levels`, `parent` | Framed message-tray model with indicators |
| `databaseStack` | `position`, `levels`, `radius`, `parent` | Storage drums with a grounded base |
| `monitor` | `position`, `width`, `height`, `product`, `parent` | Desktop display with a physical stand and caller-supplied product mark |
| `draftBoard` | `position`, `rotationY`, `title`, `statusText`, `lines`, `detailId`, `width`, `height`, `parent` | Framed illustrative project plan |
| `stairFlight` | `position` (top start), `rotationY`, `width`, `run`, `drop`, `steps`, `supportDrop`, optional `undersideThickness`, `parent` | Supported descending treads and rails; local +Z follows travel |
| `curvedStaircase` | `curve` (THREE.Curve), clear `width`, `steps`, optional `surfaceMaterial`, `parent` | `{root, walkingCurve, deckWidth, entry, exit}`; ascending or descending fitted curved treads, continuous stringers and railings. Width excludes the handrail radius; deckWidth includes rail support. Geometry and camera must share the same curve. |
| `workstation` | `position`, `rotationY`, `parent` | Dual-screen desk, keyboard, mouse and PC; screen content represents learning exercises. |
| `gamingChair` | `position`, `rotationY`, `parent` | Five-caster chair with upholstered seat/back and armrests |
| `chimney` | `points` (connected world/local XYZ route), `width`, `smokeCount`, `parent` | `{root, outlet, update(time)}`; continuous masonry flue, cap and sparse depth-tested smoke; pass time 0 for reduced motion |
| `fireplace` | `position`, `width`, `parent` | `{root, update(time)}`; stone surround, coals, crossed logs, layered flames, sparks and flickering light; pass time 0 for reduced motion |
| `documentBoard` | `position`, `rotationY`, `width`, `height`, `content`, `detailId`, `parent` | Framed, lit board (`theme`: `slate` default, or `parchment`) with caller-supplied title lines, sections, colour samples and footer. With no sections it renders one centred statement plus footer. Lettering scales with the board |
| `projectFolio` | `position`, `width`, `depth`, `pages` (two document-content objects), `detailId`, `parent` | Open tabletop folio with lit parchment pages; ground it with `placeOnSurface` |
| `raceCar` | `position`, `rotationY`, `color`, `accent`, `scale`, `parent` | Open-wheel display miniature with tyres, suspension, cockpit halo and wings |
| `displayRifle` | `position`, `kind` (`rifle` / `sniper`), `bodyColor`, `accentColor`, `secondaryColor`, `scale`, `parent` | Nonfunctional decorative skin silhouette with mounting brackets; no mechanical internals |
| `gamepad`, `terminalFigure` | `position`, `scale`, `parent` | Small gaming/programming collectibles; ground them on a measured surface |
| `headset` | `position`, `color`, `scale`, `parent` | Headset miniature with ear pads, headband, microphone and physical stand |
| `computerMouse` | `position`, `color`, `scale`, `displayAngle`, `parent` | Mouse miniature; nonzero display angle adds an inclined display stand |
| `desktopMini` | `position`, `scale`, `parent` | Miniature retro computer with a printed terminal screen and modeled keyboard |
| `knifeDisplay` | `position`, `kind` (`butterfly` / `karambit`), `scale`, `parent` | Decorative blade silhouette with display supports |

`materials` is the caller's palette. Supply the entries used by the desired factories: `oak`, `darkWood`, `crown`, `rail`, `panel`, `back`, `beam`, `brass`, `iron`, `ceramic`, `paper`, `black`, `screen`, `leaf`, `linen`, `shade` and `glass`. Shelf boards default to `rail`, with `oak` as a fallback, and also accept a specific material. A chair/model asset uses its own supplied glTF materials instead.

The optional landscape factories additionally use `exteriorWood`, `bark`, `roof`, `moss`, `foliage`, `grass`, `stone`, `soil`, `tomato` and `cucumber`. Portal walls default to `plaster`. Door leaf groups remain separately transformable after optimization; call `setOpen` to move the hinge, not to rebuild the mesh. Lighting is part of the lantern factory; the room renderer still owns the overall lighting setup.

`cutTerrainOpening(geometry, {left, right, back, front})` in `terrain-opening.js` cuts an exact local-XZ rectangle out of a terrain mesh, preserving interpolated normals and UVs. The caller owns the returned geometry and supplies the basement walls/landings; the utility does not create underground architecture by itself. Display boards must mount in front of the actual masonry/trim surface, not the wall's centre plane.

Editorial display content uses `{eyebrow, titleLines, sections: [{heading, lines}], swatches: [{label, value}], footer}`. An optional `illustration(context2d, {x, y, width, height})` callback draws caller-owned poster artwork within the sheet. Printed material is mapped to one face of a solid sheet/page, preserving physical depth and occlusion. Typography fits the sheet's aspect ratio. Factories own generated textures/materials; projects supply all claims and text. Full accessible content belongs in the caller's detail dialog.

## Labels and resource ownership

Nameplate `position.z` is the mounting surface. The default solid plaque starts 0.75 mm beyond it and is 4 mm thick. Text is mapped directly to the positive-Z face of that mesh. There is no additional rectangular text plane or overlapping printed outline. Depth testing remains enabled, so labels do not show through walls or other objects. Mipmaps and anisotropic filtering reduce texture shimmer, and unlit high-contrast text stays readable under changing room lights. The text is fitted to its plate, not stretched.

Shelf factories use the same solid-board component and return its actual front and top surfaces. There is no extra trim sticking out behind the upper half of a label. Cornice layers meet continuously. Device screens and logos occupy separate depth layers; phone stands stay level while their bodies tilt, and laptops have a physical hinge.

Cabinet door rails terminate at their stiles, the cabinet body fits between its posts, and wall-shelf uprights run between boards. Arch jambs stop below their caps; window sides fit between the horizontal rails. These joins avoid overlapping faces on the same plane. Wall-shelf levels must leave a positive gap between boards. `wall` defaults to the caller's `plaster` material and rejects apertures outside its bounds or touching another aperture; use it for enclosed window openings, not bottom-open doorways. It is centred on local X/Z with its base at local Y=0.

`boundsInParent(object)` measures the geometry in its parent's coordinates. `placeOnSurface(object, {surfaceY, clearance: 0})` uses those bounds to seat the lowest geometry on a surface, including rotated/scaled objects. Its returned bounds can be used to stack another object. Await `ready` before placing a loaded asset.

`ready` awaits model instances. `optimize()` merges compatible static parts in each component's local coordinates while retaining nested component groups, materials and detail identifiers. Caller-provided palette materials are not disposed by the kit. The kit owns its generated geometries, nameplate/logo textures and loaded asset resources; dispose it only when its components are no longer needed.

Groups positioned with `placeOnSurface` retain their support hierarchy during parent batching, including custom groups such as rolled plans. Their children must not be absorbed into an ancestor mesh: that would invalidate their support bounds and make subsequent placement checks meaningless.

Use embedded-buffer glTF packages where download-manager compatibility matters. The house supplies local `public/models/armchair/model.gltf`; no separate `.bin` request is needed. Image textures are normal asset requests, not user downloads.

Current checks: `npm run test:3d` exercises the live house, camera, enclosure and rigged assets; `npm run test:finishes` checks floor/wall/ceiling joins; `npm run test:posters` checks local artwork, proportions and full-frame coverage. Static checks do not replace inspection and moving-camera review.

The room renderer also multisamples its offscreen colour buffers. `antialias: true` on `WebGLRenderer` alone does not smooth a scene rendered through single-sample post-processing buffers. All passes use identical integer drawing-buffer dimensions, including at fractional display scaling. This rendering setup is separate from the component materials and geometry.

## Stacked stairs and chimney placement

A stairFlight normally has solid fill down to supportDrop. For stacked flights, pass undersideThickness (for example .26 m) so the upper flight does not fill the lower flight's headroom. This builds a stepped slab with connected risers. Rail posts sample the configured step count, including the final tread. Enclosure walls and landings belong to the caller; an opaque structural bearing must bridge the full height between adjacent room/stair floors and ceilings.

Chimney points define a continuous connected route from behind a fireplace to the outlet. Keep flue solids behind the firebox/back wall, clear of artwork. Clear exterior foliage around the short plume, and check the actual initial camera view for visibility. Smoke owns its canvas texture and sprite materials; depth testing stays enabled, depth writes are disabled, and update(0) freezes ambient movement. A chimney root remains transformable and its smoke remains dynamic after batching.

Door placement must update every structural layer: inner room wall, exterior shell aperture, doorway frame, animated leaf, landing and camera. Keep original and new entrances as separate objects when both remain in the house; restoring a facade door also requires clearing the interior route behind it.

## Wall finishes and internal doorway liners

`artPrint({imageUrl, title, position, rotationY, width=.60, height=.90, background='#eee5d3', detailId='', parent})` creates a timber-framed image sheet. Artwork covers the entire front face with no added mat, border or caption. Callers should match width/height to source proportions to avoid cropping; the generic renderer uses centered cover fitting. Source transparency is composited over background. The image loads through the kit's manager and `ready` promise; generated canvas texture, front material and geometry are kit-owned. Depth testing stays enabled. The frame's rear mounting plane is local Z=-.025; use measured wall faces for placement. Portfolio subjects, downloaded files and credits belong to room data, not the component.

`wallCovering({position, rotationY, width, height, panelHeight=.90, openings=[], paperColor, patternColor, panelColor, pattern=true, parent})` adds wallpaper above a painted lower panel band. Position is the base centre on the wall face; local +Z faces into the room. Openings use local `{x, bottom, width, height}` or `{x, bottom, width, springHeight}` for an arch. Match these to the structural wall apertures. Wallpaper is 8 mm forward of the root, the painted backing is 24 mm deep, and trim projects farther. It does not replace a structural wall. Original procedural textures/materials are kit-owned; borrowed palette normal maps remain caller-owned.

`sconce({position, rotationY, scale=1, intensity=3.5, parent})` returns a shaded wall light with a backplate starting at local Z=0. Place it against the actual finished surface, with only a small mounting clearance.

`doorwayTrim({position, rotationY, width=1.32, springHeight=1.82, depth=.36, border=.12, material, parent})` returns one timber arch liner and two jambs through a wall opening. Use one liner per internal portal, sized to the wall thickness. It replaces neither the structural portal wall nor the door leaf.

`stairFlight` also accepts optional `treadMaterial`, `structureMaterial` and `omitLastTread=false`. Tread caps project 6 mm beyond each run interval; adjacent landing boundaries must meet this lip without duplicating its top face. Set omitLastTread only when a caller-owned continuous floor supplies that entire terminal walking surface. Rails remain supported at the endpoint. Caller materials remain caller-owned.

## Domestic furniture APIs

| Factory | Inputs | Result |
| --- | --- | --- |
| roundTable | position, radius, height, parent | {root, surface:{topY,radius}} with turned pedestal and three feet |
| fruitBowl | position, scale, parent | Ceramic bowl with modeled apples/pear; use placeOnSurface |
| cupboard | position, rotationY, width, height, depth, parent | {root, surface:{topY,width,depth}} with paneled doors, leaf carving and handles |
| basket | position, radius, height, parent | Woven basket group; callers supply logs/blankets |
| hearthTools | position, parent | Fireplace stand and two tools |

These factories contain no room identifiers or portfolio text. Cupboard/table mount heights are local to their root; loaded miniatures must be normalized and seated on the actual shelf top. Curved stairs support descending curves; their plan must keep the horizontal curvature radius greater than the deck half-width, otherwise the inner edge folds. Surface material is caller-supplied and remains caller-owned.

modelAsset uses SkeletonUtils.clone for bone ownership when a glTF contains rigged meshes. batchComponent skips SkinnedMesh rather than stripping skin weights. verify-figures.mjs exercises actual imported figures and fails if a clone references bones outside its own instance.

Product devices render a launch screen from `icon`, `name`, `caption` and `accent`. It is not a screenshot. `documentBoard` accepts `canvasWidth` (default 1200); a smaller value makes the same text larger on the board.

`wallCovering` accepts `pattern:'stone'`: coursed masonry from floor to ceiling, without the dado rail or battens. `paperColor` is the stone and `patternColor` the mortar.

`stream` also returns `setReflecting(boolean)` and `excludeFromReflection(objects)`. The last reflection stays visible while refreshing is off. `box` uses one bevel segment below 4 mm and three above.

`whenFontsReady(context, draw)` in `canvas-text.js` runs drawing after the brand fonts load and adds it to `ready`; `canvasSize(width, height)` keeps surface proportions.
