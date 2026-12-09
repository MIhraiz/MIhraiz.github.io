# The 3D woodland house

Local: http://127.0.0.1:5175/3d/ · Built preview: http://127.0.0.1:4175/3d/

`main.js` owns rendering, scroll/navigation, accessibility controls and detail dialogs. `house/layout.js` owns the measured openings, floor heights and route; the exterior and interior stair curves are shared with camera movement. `rooms/collection.js` builds the upstairs collection using the common component library. Imported artwork/models/materials are local and explicitly credited.

## Journey

Garden → front-right outdoor stairs → upper side entrance/welcome → collection → seven released products → Taking shape → open west descent → mobile → systems → Whole Product, Built Solo → separate cellar switchback → gaming/hobbies → hearth/contact.

Ground/upper/basement floors are .0355 /4.0355 /-3.1645 metres. The original ground door remains X0,Z8.58; upper entry is X4.14,Z3.8. The west bay extends to X-4.90. The upper and basement stairs are separate, and the latter retains its halfway turn. The latest side enclosure closes the unused pocket beneath the north display ledge, left of the first cellar descent.

Stops: welcome.46, collection.65, products.832, prototypes1, upper descent1.11–1.51, mobile1.65, systems1.98, full-stack2.14, cellar2.38–2.71, gaming2.85, hearth3.08. Total scroll derives from400vh per logical unit. Preserve position/gaze continuity and first-scroll response.

## Content and presentation

- Published products: Harri Live, TeamLive, TeamHub, FlashStore, M&B, Baraka PoS and the open-source KSwatch library. The "Out in the world" cabinet places them from `content/products.js` by `type`: phones/tablets on the upper board (up to 6), laptops and the PoS terminal on the middle board (up to 4), libraries as colour-chip fans on the base board (up to 5). Slots use a fixed pitch per row and partial rows are centred; devices are drawn at .75 of their earlier size. The table lamp stays at the right end of the phone row only while that end is free. A new product needs only an entry there plus its icon; `card` points at its 2D `#yard .product` card, which supplies the dialog text and link.
- Prototypes: Omailo, Onfinity and Flaremap (KMP phones), E-Commerce and Pathfinder (laptops). The rack's top shelf keeps a plant and an upright book. Dialog text comes from the 2D in-progress list.
- The mobile bench and consecutive systems/full-stack benches occupy the ground floor. The small architecture board contains working principles; no rejected laptop-to-backend cables.
- Basement: PC/dual displays, F1/CS/peripheral collections, CC0 Kenney fantasy miniatures and hearth seating. Actual game/development artwork replaces generic filler prints; no inner mats or captions.
- Warm wallpaper/painted lower panels cover interior faces above ground; the cellar is coursed stone. Single doorway liners replace nested arches. The upper collection, bay and landing share one ceiling. Floor finishes have one exposed owner, with backing below them.
- A sparse smoke plume comes from a connected chimney. Reduced motion freezes ambient animation. Model buffers remain embedded to avoid download-manager interception.

The 3D case-study dialogs import `../2d/index.html?raw`; the chooser is independent and does not load Three.js. Brand/2D links allow visitors to change experience. Development reference comparison and all other trial entry points have been removed.

## Validation and open issues

The header and loading screen use the original 2D avatar from `/profile/photo.jpg`, styled by `shared/identity.css`. House stylesheets load directly from index.html so the loading screen is styled before JavaScript arrives. `npm run test:loading` deliberately holds the main script, then checks avatar loading and responsive views; PREVIEW_URL selects the built preview.

`npm test`, `npm run test:3d`, `npm run test:finishes`, `npm run test:posters`, and `npm run test:decor` cover their named areas. The optional `?audit=1` query exposes `window.__portfolio3d` for diagnostic scripts; `&unbatched=1` preserves individual meshes for geometry diagnosis. Inspection-return movement takes650ms, so wait for it to finish before labeling a screenshot. Test scripts may hold a known camera via the existing modal pause for direct inspection views.

`npm run test:review` checks plaque proportions, caption numbering, stair gaze, the stone cellar and per-stop triangle budgets. `model.cull(progress, showAll)` hides floors the route cannot see; `__portfolio3d.showEverything(true)` disables it for comparison captures. The cellar stone comes from `cellarFinish` in `house/interior-finishes.js`.

The reduced front-door generalist sign awaits review, and previously reported doorway/step flicker remain open pending a matching reproduction. Targeted geometry checks and fresh captures have not reproduced every user view; do not mark those issues accepted. Consolidating routes does not alter that status.

See [the living room guide](../docs/ROOM_BUILDING_GUIDE.md) and [component contract](../scene-components/README.md). Nothing is deployed by this migration.
