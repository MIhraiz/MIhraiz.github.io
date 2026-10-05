# Canopy v2: upper entrance, ground workshop, basement lounge

Local review: http://127.0.0.1:5174/house-study/

Built preview: http://127.0.0.1:4174/house-study/

Preserved original: http://127.0.0.1:5173/house-study/

## Journey

Garden -> curved outdoor stairs from the front-right -> upper welcome door -> collection and published products -> Taking shape -> internal switchback -> ground-floor mobile -> shared systems/full-stack workshop -> internal switchback -> basement gaming -> hearth/contact.

This corrects the rejected ground-first route from commit 179593b. The collection keeps its furniture in local coordinates and moves up 4 m. Its floor is Y 4.0355. Ground floor is Y .0355; basement is Y -3.1645. Four internal flights use a shared rear stairwell. Upper descent drops 4 m; cellar descent drops 3.2 m. Each descent retains a halfway turn. The terrain is cut around the underground structure; continuous masonry closes the below-ground perimeter.

The original main front door stays at ground X 0, Z 8.58, with its vestibule and approach steps. The 26-step exterior stair starts farther right at X 3.7, Z 10.4, wraps around the tree and reaches the right-side porch at X 5.9, Z 3.8. A separate upper door is modeled through the right wall at X 4.14, Z 3.8. The superseded upper front doorway is a solid windowed wall. Treads and camera share the same curve; the gaze follows the climb and turns toward the door on the landing. The upper side door carries the generalist statement and opens continuously after the reading stop; entry has no additional threshold hold. The oversized certificate redesign remains explicitly deferred.

Stops are defined in layout.js: welcome .46, collection .65, published .832, Taking shape 1, mobile 1.65, systems 1.98, full-stack 2.14, gaming 2.85, hearth 3.08. Scroll height is derived from the final route progress at 400vh per logical unit. Transit inspection rotates close to the camera to preserve stair clearance.

## Content and atmosphere

- Six published products, including M&B beside FlashStore. E-Commerce stays on the prototype shelf.
- Ground mobile keeps the Android/Kotlin/iOS bench and Jetpack Compose, Koin & Ktor, Offline-first labels.
- The restored main vestibule opens onto clear ground-floor space; the systems bench, title and library now occupy the workshop east wall. Shared workshop preserves Services that hold up and the exact title Whole Product, Built Solo. Its independent laptops have a design notebook between them; the small generic Architecture & Design System board remains clickable.
- Basement gaming has PC, dual displays, gaming chair, hardware shelves on the side wall, and F1/CS-inspired hobby displays on the front wall. The screens illustrate learning, not a claimed released game.
- Hearth has a fireplace, two chairs, coffee table, writing desk and contact invitation. Its flue runs behind the fireplace and underground to the front-left exterior chimney. Seven low-opacity smoke sprites rise through a short clear outlet corridor. Reduced motion freezes smoke, flame and water.
- Buffers remain embedded; no export actions or runtime .bin requests are introduced. All work remains local.

## Implementation

layout.js controls the route and floor allocation. exterior-route.js is shared by staircase mesh and camera. interior-stairwell.js builds both descents. rearranged-rooms.js places the ground workshop and basement gaming/hearth with reusable scene components. model.js assembles these, the elevated collection, restored ground entrance, separate side entrance, chimney and landscape. The old upper-floor.js, ground-gallery.js and basement-room.js are inactive historical assemblies, not the current floor allocation.

Generic factories include chimney (connected points, width, smoke count), stairFlight (optional thin underside for stacked flights), curvedStaircase, workstation, gamingChair and fireplace. See the component contract and shared room-building guide.

## Verification

npm test covers corrected floor order, route continuity, forward stair gaze, original-source isolation, sampled camera/floor clearance, enclosure seams, smoke/reduced-motion behavior, dialogs and desktop/narrow travel. npm run build builds the local previews. Captures and reports are in test-results/entry-revision. A read-only review checked the stacked-flight headroom and confirmed the repaired underground corner.

Visual approval remains pending. These checks sample bounded routes and views; they do not prove every inspection angle or GPU artifact absent. The existing large Three.js bundle warning remains. No deployment has been performed.

2026-10-05: latest door-placement correction verified by build, canopy suite and baseline room-study suite. The upper landing is cut to meet the stair endpoint without overlapping ascending treads. User visual approval remains pending.

The house-only buildRoom option `rightDoor: {z, width, springHeight}` makes a real aperture in the collection right wall; the default room-study wall stays unchanged.
