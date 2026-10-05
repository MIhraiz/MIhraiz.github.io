# Cinematic v2 — real-time 3D

Local entry: `/cinematic-v2/`. The original portfolio, procedural prototype and image tour remain unchanged at their existing URLs.

## What is modeled

The cabin shell, partition walls, doorways, floors, roof, window frames, hinged front door, spiral stair, product cabinet, devices, prototype shelf, mobile exhibit, systems model, gaming desk and fireplace are geometry. A single perspective camera moves inside this scene. Lighting, surface normals, occlusion and viewing angles update as the camera moves. No full-room image is used as a background or room plane.

The approved artwork is the visual reference. This implementation uses independently modeled architecture and selected existing detailed furnishings. It does not reconstruct the original images exactly and does not yet achieve their visual realism. The Weave image-to-3D connector was unavailable because the account was not linked; no remote model-generation job was run or charged.

## Controls

- Scroll forward/back to follow the physical route. Room navigation animates along that route.
- Drag in the scene to look around.
- **Explore freely:** WASD / arrow keys, or touch direction buttons, move the camera. Solid bounds constrain movement around walls and furniture. Stair height follows the modeled treads.
- **Resume guided tour:** return to a nearby unobstructed point on the camera path. If the direct rejoin is blocked, move into open floor first.
- **The house:** show a small position map and current floor.
- **Detail: high/light:** toggle ambient occlusion; mobile starts in light mode.
- **Motion on/off:** pause ambient effects. System reduced-motion preferences also pause ambient effects.
- Select a device or use the room action for details. Escape closes the dialog.
- Viewing and interacting with the house do not download model files. The earlier export action and automated export test have been removed.

## Sources

The local source manifests retain exact source URLs, licenses and SHA-256 hashes:

- [Surface materials](assets/materials/sources.json): wood, plaster, bark and forest ground from Poly Haven, distributed under [CC0](https://polyhaven.com/license).
- [3D furnishings](../public/cinematic-v2/models/sources.json): ArmChair_01, fern_02, vintage_oil_lamp, book_encyclopedia_set_01, potted_plant_01 and gothic_coffee_table, also CC0 from Poly Haven.
- [Original product logos](../3d/assets/sources.json): source URLs retained from the portfolio asset collection.

The model files live in `public/cinematic-v2/models/`, with source glTF geometry and referenced textures preserved. Runtime loads `model-embedded.gltf`: its geometry buffers are data URIs inside the JSON file, so the browser never requests separate `.bin` files that external download managers can intercept. `scripts/embed-v2-buffers.py` creates these packages and records hashes in `embedded-buffers.json`. These furnishings are existing scanned/modeled assets; they were not generated from the approved room pictures. Material maps are surface textures applied to 3D geometry, not substitutes for modeled rooms.

`scripts/fetch-v2-materials.py` and `scripts/fetch-v2-models.py` reproduce the small selected asset set. Browser production assets are copied/bundled by Vite. Nothing has been published.

## Validation and limitations

`scripts/verify-v2.mjs` tests the assembled application, samples the camera path against solid model bounds, checks progressively opening door geometry, visits nine stops, opens case-study dialogs, ray-picks a product, walks and looks around, and checks mobile layouts, absence of downloads and absence of external `.bin` requests. The earlier test that clicked model export was removed after the user reported repeated downloads. Separate binary buffer requests were subsequently eliminated because Internet Download Manager was running and could intercept them outside the browser's normal download events. `scripts/inspect-v2.mjs` records the higher-detail visual tour. Outputs stay in ignored `test-results/cinematic-v2/`.

The free-walk collision system is a conservative room-scale controller using solid bounds and modeled floor/stair heights, not a general-purpose physics engine. The model needs further art direction and custom asset modeling to reproduce the generated images faithfully. The current room layout and hidden surfaces are an interpretation of the references, which do not describe one fully consistent architectural model.
