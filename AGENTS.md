# Canopy v2 working instructions

This is the independently copied `portfoltio-canopy-v2` project. Read `docs/canopy-v2/PLAN.md`, `docs/ROOM_BUILDING_GUIDE.md`, `house-study/README.md` and the component README before scene work.

- Never edit or import live files from the original `portfoltio` folder. Keep original ports 5173/4173 untouched; this copy uses 5175/4175.
- Keep the original main front door at ground X 0, Z 8.58. The exterior stair starts a little to its right, curves around the house, and ends at a separate upper-right wall door. Do not relocate the main door upstairs.
- The corrected route starts with front-right outdoor stairs and enters upstairs for welcome/products/Taking shape. Internal stairs descend to ground-floor mobile/shared systems-full-stack, then basement gaming/hearth.
- Keep the fireplace connected to a real exterior chimney; use a small sparse smoke plume. Keep the exterior staircase clear.
- Route and stair geometry share measured coordinates. Maintain 400vh per logical unit and derive the end from the route.
- Preserve the exact titles and product statuses: Whole Product, Built Solo; FlashStore on the published shelf; M&B live; E-Commerce as the placeholder. The Architecture & Design System frame is generic principles, not a product diagram. Door-sign redesign remains deferred.
- Keep the guide and affected READMEs synchronized with decisions and verified results. Geometry checks do not imply user visual approval.
- Shared-topic combinations require user agreement unless already approved: systems/full-stack and the hobby collections are approved; gaming and hearth together in the basement are also approved.
- Run all commands in the existing shell; never launch visible terminals. Use hidden subprocesses (windowsHide / CREATE_NO_WINDOW / Start-Process -WindowStyle Hidden).
- Browser checks use headless Chromium --enable-gpu and acceptDownloads:false. Monitor browser errors, download attempts and .bin requests. Model buffers stay embedded.
- Check floor-height continuity as well as opaque enclosure seams, actual support bounds, label occlusion and camera clearance. Verify original hashes before handoff. Keep work local.

- Current 2026-10-10 implementation: separate west open upper descent and east cellar switchback. Modest west bay authorized; retain accepted exterior stairs. HOME-REVISION.md and HOME-PLAN.md describe the current room organization. Generic domestic components and verified CC0 local figures are approved within this scope. New visual results still require user review.
