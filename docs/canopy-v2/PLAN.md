> Superseded on 2026-10-10 by [HOME-REVISION.md](HOME-REVISION.md) and [HOME-PLAN.md](HOME-PLAN.md). The stacked interior stairs and earlier room arrangement below are historical, not the current implementation.

# Canopy v2 corrected entrance and floor plan

User correction, 2026-10-05. This supersedes the ground-first ascent implemented in commit 179593b. The original independent source remains the fallback. Work only in this v2 directory.

## Approved journey
Garden -> outdoor curved stairs from the front-right -> upper entrance/welcome -> published products -> Taking shape -> internal descent -> ground-floor mobile and shared systems/full-stack workshop -> internal descent -> basement gaming and hearth/contact.

The latest user explicitly chose mobile and full-stack on the ground floor and gaming with the hearth in the basement. The existing systems/full-stack pairing is preserved. The fireplace has a continuous modeled flue leading to an exterior chimney, with a small sparse smoke plume. Place the chimney on the left to clear the entrance stairs; this placement is an implementation decision, not a separate user preference.

## Implementation
1. Keep the previous v2 commit and the original hash manifest for rollback.
2. Keep the original main door/vestibule at ground level (X 0, Z 8.58). Products remain upstairs. Begin the external stair a little farther right (X 3.7, Z 10.4), curve around the right side, and enter via a separate upper side door (X 4.14, Z 3.8). Share the stair curve with the camera. Close the superseded upper front entrance with a proper windowed wall.
3. Build a stacked interior switchback stairwell, real floor apertures, opaque underground walls, and shared landing coordinates. Move the existing shared workshop to ground level and gaming/hearth to the basement. Preserve furniture, content and support bounds.
4. Add a reusable chimney with continuous masonry/flue connections and restrained animated smoke. Freeze ambient animation for reduced motion.
5. Update stops, camera headings and reference selection. Preserve 400vh per logical unit and derive total travel from the route.
6. Verify route/floor order, continuous travel and geometry clearance; tour all transitions and content stops at desktop/narrow widths; check errors, downloads, .bin requests and original hashes.

Door certificate redesign remains deferred. Keep local ports 5174/4174. No deployment. The previous route checks must be replaced by checks for this corrected topology, not presented as evidence for the new implementation.

## Latest door placement correction (2026-10-05)

The user clarified that the original main door must stay where it was. The upper entrance is a different doorway on the right side. The main front vestibule is restored at ground height, including its approach steps. The tour's generalist certificate accompanies the upper side entrance; its size remains deferred. The systems exhibit moves onto the ground workshop's right wall so the original entrance connects to clear floor, without changing its content or the room allocation. Revision verification passed; user visual approval is pending.
