# Full-house cinematic production brief

The full-room artwork pass is complete: nine generated scenes and nine upscaled 4K masters are integrated into the local cinematic tour. The shot specifications below preserve the production intent; continuous camera footage has not been produced. See [production notes](PRODUCTION.md) for actual output dimensions and the implemented format.

## Non-negotiable requirements

- Native 3840 × 2160 or higher where the connected generator supports it. Record actual dimensions from the saved file, not from the prompt.
- Never describe an enlarged 1672 × 941 source as native 4K.
- All rooms share the same compact architecture, materials, lens language and late-afternoon lighting.
- No more cut-out door patches or extreme zooms into low-resolution stills.
- Real logos, UI text and case-study copy remain separate from generative room artwork.
- A genuinely continuous walk requires a coherent 3D model or connected rendered/video shots. High-resolution stills alone do not solve motion continuity.

## Approved visual identity

A small inhabited fantasy cabin built around an old tree. A ground floor and attic, arranged as adjoining rooms around a stair corner. Honey oak, rounded timber arches, quiet ochre plaster, warm brass, restrained moss green. Human-height lenses, warm practical lighting, believable contact shadows and scale. No mansion-like interiors, oversized desks, detached labels, duplicated doors, fused furniture or blocked openings.

## Room shot list

### The cabin

Outside. The compact two-storey cabin nested in the old tree, vegetable beds and broad entrance stones.

Camera: Human-height three-quarter establishing shot; front door fully visible; no extreme wide-angle distortion.

Required objects:
- Small crooked moss roof
- Tomatoes and climbing cucumbers
- Wide flagstones aligned with the entrance steps
- Single warm brass doorway lantern

### A generalist, on purpose

Ground floor · entrance. The first pause inside: an engraved certificate-style personal statement, before any projects.

Camera: Straight-on, eye-level composition facing a SOLID wall; the next doorway is visible at the side.

Required objects:
- Framed blank parchment with decorative border and seal
- Small console with copper lamp and books
- Front window beside the doorway, never behind the certificate

### Out in the world

Ground floor · collection. The larger entrance/showcase room with a modest cabinet and a compact prototype wall shelf.

Camera: Full-room view, square to the cabinet; all five devices and the smaller side shelf remain visible.

Required objects:
- Three mobile-device stands for Harri Live, TeamLive and TeamHub
- Two deep laptop shelves for FlashStore and Baraka PoS
- Small prototype wall shelf beside the interior door
- Empty screen surfaces for real logos applied later

### Shared foundations

Ground floor · east studio. A small workbench against the window wall, with clear doorways and a single shared platform concept.

Camera: Direct, eye-level view square to the window-wall desk; a compact room rather than a showroom.

Required objects:
- Small green Android figure
- Small iOS device display
- Shared Kotlin Multiplatform core between the devices
- One notebook; no lantern clutter or floating signs

### Complete products

Ground floor · workshop. One compact client-to-admin workstation showing end-to-end ownership.

Camera: Straight-on, eye-level wide composition with the workbench fully in frame.

Required objects:
- Laptop for the client storefront
- Separate admin monitor
- Small storage/server model
- Modest framed M&B work-in-progress plan
- Blank screens for accurate live product labels

### A different perspective

Between floors. A winding wooden staircase around the tree, connecting the same two floors.

Camera: Eye-level landing view along the curve; enough depth to understand the next landing and the forest window.

Required objects:
- Consistent tread dimensions
- Continuous handrail
- Old-tree trunk
- A clear window view and no wall gaps

### Follow the request

Upper floor · systems workshop. A carefully crafted physical model of a real request and event flow, sitting on one small workbench.

Camera: Eye-level, slightly elevated enough to read the physical connections without an overhead diagram.

Required objects:
- Client device
- Authentication gate with a small lock
- Separate shop-service unit
- Event-queue rack
- Database cylinders
- Connected brass channels with blank small nameplates

### Never stop playing

Upper floor · play room. A comfortable gaming and game-development corner under the same timber roof.

Camera: Direct view of a wall-side setup, including the complete chair and PC; unobstructed entrance.

Required objects:
- Two monitors on physical stands
- PC tower with restrained illumination
- Keyboard and mouse
- Gaming chair pulled slightly aside
- Small controller, no oversized handheld

### Let’s build something

Upper floor · hearth. A quiet closing scene: two chairs, a low fire and an inviting place to talk.

Camera: Eye-level composition facing the fireplace, with both chairs and the table readable.

Required objects:
- Stone fireplace attached to the wall
- Two appropriately scaled chairs
- Low table with a mug
- Soft light from a forest window
- No floating labels or decorative text

## Resolution finding

The explicit native-4K request to the built-in generator returned 1672 × 941. The user subsequently accepted 4K upscaling. All nine final masters were verified at 3840 × 2160 after FSRCNN x3 super-resolution and area downsampling. The exterior source measured 1672 × 940; the eight interior sources measured 1672 × 941. Both the interface and manifest distinguish these outputs from native 4K generations. No account linking was needed.
