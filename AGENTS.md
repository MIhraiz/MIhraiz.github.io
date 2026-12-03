# Portfolio working instructions

The active project has exactly three public routes: `/` chooses the experience, `/2d/` is the original illustrated portfolio, and `/3d/` is the current tree-house journey. Previous proof-of-concept pages have been retired; do not recreate them or add live dependencies on their old folders.

## Agent-agnostic project

This file is the single source of truth for every coding agent and human contributor. Keep the repository tool-neutral: no agent-specific instruction files (CLAUDE.md, GEMINI.md, .cursorrules, copilot-instructions), agent-only syntax or tool parameters, plugin/skill invocations, or agent-named folders (plans live in `docs/plans/`). Agent local state stays out of git via `.gitignore`.

## Before editing

Read `docs/ROOM_BUILDING_GUIDE.md`, `3d/README.md` and `scene-components/README.md`. The measured floor plan is `3d/house/layout.js`; the renderer is `3d/main.js`. Reuse generic scene components. The 2D HTML remains the content source for 3D dialogs; root index.html is only the chooser.

## Preserve accepted decisions

- Keep the main ground door at X0/Z8.58, the outdoor stair starting to its right, and the upper entrance on the right side.
- Journey: upstairs welcome/products/prototypes; separate open west descent to ground mobile/shared systems/full-stack; independent east switchback to basement gaming/hearth. Do not merge other topics without asking.
- Preserve 400vh per logical route unit and derive normalization from endProgress (currently3.08).
- Maintain the small exterior smoke plume and connected chimney. The generalist door sign was reduced on 2026-11-24 at the user's request to fix all findings; its final design awaits review.
- Exact wording/status: Whole Product, Built Solo; FlashStore; M&B published; E-Commerce prototype. Architecture & Design System contains generic principles.
- Artwork is local, attributed and fills its frames without generated white borders. Keep imported model buffers embedded.
- Keep structural backing below decorative finish surfaces. Test floor ownership, support, doorway/headroom clearance, wall finishes and actual inspection angles; passing probes do not imply visual approval.

## Scope and cleanup

- Work in this independent `portfoltio-canopy-v2` repository. Do not modify or import live files from its sibling `portfoltio`.
- Current ports are5175/4175. Port5174 belongs to another application; do not stop it. No deployment without a request.
- Prior complete house checkpoint:464702e. Preserve current tests, credits and guidance, but avoid reviving obsolete experiment scripts/assets.
- Update the shared guide and relevant README with each reusable lesson, new decision or verified fix. Keep unresolved visual reports explicit. This is per-change maintenance, not scheduled work.

## Processes and validation

Use the agent's built-in shell with non-login, non-interactive commands. Never open terminal windows. Background Node processes use windowsHide:true; Python subprocesses use CREATE_NO_WINDOW; Start-Process uses -WindowStyle Hidden. Check every recursive deletion/move resolves within the intended workspace.

Browser checks use headless Chromium --enable-gpu and acceptDownloads:false. Record errors, downloads and .bin requests. Run appropriate scripts from package.json, verify the built preview when changing routes/assets, and run verify-preservation and the local test:original audit before handoff. Keep the chooser free of eager 3D imports.

`npm run build:file` writes `dist-file/`, an offline copy that opens from disk without a server (scripts, styles, textures and models inlined per page). Use it to share a review link instead of leaving local servers running; stop any servers you start before handoff.
