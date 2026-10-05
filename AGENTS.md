# Canopy v2 working instructions

This is the independently copied `portfoltio-canopy-v2` project. Read `docs/canopy-v2/PLAN.md`, `docs/ROOM_BUILDING_GUIDE.md`, `house-study/README.md` and the component README before scene work.

- Never edit or import live files from the original `portfoltio` folder. Keep original ports 5173/4173 untouched; this copy uses 5174/4174.
- The user approved the entire rearranged house: original ground-floor story, flat hobby gallery, sheltered exterior ascent, upstairs systems/full-stack workshop, separate gaming room and hearth/contact.
- Basement geometry is not part of the active v2 tour. The original retains its basement, furniture and all current fixes. Historical notes are in docs/canopy-v2/BASELINE-GUIDE.md and BASELINE-HOUSE.md.
- The curved stair is 26 steps, 1.15 m clear width and a 4 m rise. Route and geometry share the same curve. Maintain 400vh per logical unit, ending at 2.60.
- Preserve the exact titles and product statuses: Whole Product, Built Solo; FlashStore on the published shelf; M&B live; E-Commerce as the placeholder. The Architecture & Design System frame is generic principles, not a product diagram. Door-sign redesign remains deferred.
- Keep the guide and affected READMEs synchronized with decisions and verified results. Geometry checks do not imply user visual approval.
- Shared-topic combinations require user agreement unless already approved: systems/full-stack and the hobby collections are approved; gaming and hearth stay separate.
- Run all commands in the existing shell; never launch visible terminals. Use hidden subprocesses (windowsHide / CREATE_NO_WINDOW / Start-Process -WindowStyle Hidden).
- Browser checks use headless Chromium --enable-gpu and acceptDownloads:false. Monitor browser errors, download attempts and .bin requests. Model buffers stay embedded.
- Check floor-height continuity as well as opaque enclosure seams, actual support bounds, label occlusion and camera clearance. Verify original hashes before handoff. Keep work local.
