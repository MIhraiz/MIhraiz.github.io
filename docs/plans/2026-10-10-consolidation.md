# Portfolio consolidation implementation plan

**Goal:** Keep only the current house at /3d/, the original portfolio at /2d/, and a new experience chooser at /.

**Architecture:** Three Vite HTML entries, with a lightweight chooser independent of Three.js. Move surviving house/runtime/component assets into current-purpose folders, then remove obsolete experiments and temporary artifacts. Checkpoint 464702e retains the full prior state in Git.

**Tech stack:** Vite, vanilla HTML/CSS/JS, existing Three.js, headless GPU Playwright.

**Spec:** User request of 2026-10-10: delete other proof-of-concept versions and garbage; retain this 3D house at /3d/, retain the original 2D portfolio at /2d/, provide the main experience selection screen. This authorizes cleanup inside this active copy. The separate original repository remains untouched.

## Constraints and review focus

- Preserve the current 3D geometry, camera, content, posters and known open issues.
- Retain 2D content/interactions and working profile/CV assets after relocating its HTML.
- Home has accessible keyboard-operable links and responsive previews; no eager Three.js/model requests.
- Keep models embedded; no runtime .bin requests or download attempts.
- Remove old routes, source folders, unused downloads and build/capture artifacts. Keep current tests, credits and building guidance.
- Verify both development and production routes, deep links, modals, CV URL and portrait layout. Check that removed routes return 404.
- Validate every recursive delete/move target resolves inside this exact workspace; no changes to other projects or ports.

## Task 1: Preserve and migrate the surviving experiences

- [x] Save the complete house checkpoint (464702e).
- [x] Add a regression for three routes, lazy chooser, 2D content and house identity; confirm it fails before migration.
- [x] Capture real preview images for both experiences.
- [x] Move root portfolio to 2d/index.html; keep its content and fix local asset URLs.
- [x] Replace old 3d/ with the current house, with dedicated house/rooms/materials/content/assets modules and shared scene-components.
- [x] Migrate only used material maps, embedded models/textures, product marks and artwork.
- [x] Replace prototype selection/reference controls with links back to the chooser and the other experience.

## Task 2: Chooser and cleanup

- [x] Build index.html and home/style.css with two image-led experience links and responsive/keyboard focus styles.
- [x] Configure Vite as a three-entry MPA and correct the hidden local server helper.
- [x] Delete obsolete prototype directories, unused models/images, stale scripts/docs and generated artifacts using checked absolute paths.
- [x] Update active tests to /3d/ and current module paths; retain useful geometry/asset regressions.

## Task 3: Verification and documentation

- [x] Build and run route, content, navigation, asset, browser and original-isolation checks.
- [x] Tour representative 3D stops and details; verify 2D study interactions and CV.
- [x] Review chooser screenshots at desktop and portrait widths and production preview.
- [x] Update README, AGENTS.md, 3D README, component links and room guide to describe only the surviving app.
- [x] Record what was removed, final URLs and any remaining pre-existing visual issues; no deployment.

## Completion evidence (2026-10-11)

All tasks above are complete. Build passes with the existing large Three.js chunk warning; no new dependencies. Normalized 2D markup preservation passes, and the optional local audit confirms 240 backup hashes unchanged. Route/content/CV/dialog checks pass on both 5175 and 4175, including bare-route redirects with querystrings and retired-route 404s. The chooser does not request Three.js or models.

Camera/layout, stair headroom, figure bones, camera/floor geometry, 2,400 enclosure probes, chimney/reduced-motion checks and the complete desktop/portrait/reverse tour pass. A tour interrupted by a configuration restart was rerun successfully on frozen source. Desktop and 390px chooser captures were reviewed. The active source/assets decreased from 182.29 MiB to 14.76 MiB, excluding Git, dependencies and generated outputs.

Fresh review found old banner metadata and machine-local default-test coupling; both are repaired and checked. Existing unmatched doorway/step reports remain open. Cleanup applies to this active independent repository; the sibling original remains an untouched recovery copy, not an app dependency. Historical proofs remain in Git checkpoint 464702e. No deployment or unrelated process changes.
