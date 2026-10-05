# Portfolio working instructions

## Read before changing a room

- Read [the shared room-building guide](docs/ROOM_BUILDING_GUIDE.md), then the affected room's README and [component contract](scene-components/README.md).
- Treat `/room-study/` as the current single-room quality trial. Existing pages are separate experiments, not evidence that every room meets that quality. Keep work local unless the user explicitly requests deployment.
- The connected exterior/entrance trial is `/house-study/`; its measured floor plan and camera route live in `house-study/layout.js`. Generated images guide appearance, but openings, stairs and connections must obey that shared plan.
- The connected house includes the mobile workshop and shared systems/full-stack basement. Route progress extends beyond 1; derive the end from the route and use `endProgress` for scroll normalization. Preserve the 400vh-per-logical-unit scroll scale when adding rooms.
- The user requested the generalist statement on the front door. Read the statement while the door is closed, then open and enter directly; do not restore the earlier indoor welcome turn or extra threshold hold.
- On 2026-10-04 the user said the door certificate covers too much of the door and explicitly deferred its redesign. Keep this as an open issue; do not treat its current size as approved. The user approved the stair length, then requested an open entrance directly opposite the mobile desk with clear floor space between them. Keep the halfway turn (explicitly confirmed), align the first flight with the desk, and remove the mobile-side partition/arch. The Offline-first shelf assembly is reduced to 70% scale for the close camera view.
- Use the guide's diagnosis and review process for visual defects. Do not call an issue fixed solely because a build or static screenshot test passes.

## Keep the guide synchronized

- Shared rooms may cover multiple topics, but ask the user before combining topics into a room. Propose the specific topics and explain why sharing the space would improve the experience; implement the combination only after agreement.
- The user has approved a shared backend/system-design and full-stack workshop in a basement beneath the tree. Both grouping and location are authorized; do not ask about them again. Other topic groupings still require agreement.
- The user explicitly requested F1 models on one upper stair ledge and CS:GO skins plus gaming/programming figures on the other. Those collections are authorized. The full-stack title is exactly **Whole Product, Built Solo**; its small **Architecture & Design System** frame expresses generic working principles, not product-specific content. Do not restore the rejected backend stack/cables between its laptops.

- In the same change as a new user decision, reusable lesson, component contract, camera/layout convention, or verified fix, update `docs/ROOM_BUILDING_GUIDE.md`.
- Update its current-status table and dated decision log; distinguish user preferences, implemented behavior, measured evidence, and unresolved issues. Never mark a visual issue approved without user feedback.
- Update the component README for API changes and the affected room README for room-specific behavior. Keep shared rules in the guide and link to them rather than copying them into every room.
- Before finishing, check that documentation matches the code and checks actually run. State remaining limitations and the local review URL.
- This is a per-change maintenance requirement, not a background synchronization service. Do not create scheduled jobs without a request.

## Preserve the user's focus

- Use the existing shell tool; never launch a terminal window. Prefer `cmd.exe` with `login=false` for routine Windows commands.
- Use `Start-Process -WindowStyle Hidden`, Node child processes with `windowsHide: true`, and Python subprocesses with `creationflags=subprocess.CREATE_NO_WINDOW` on Windows.
- Keep model buffers embedded. Do not introduce export/download actions or separate runtime `.bin` requests; Internet Download Manager previously intercepted those requests.
- For browser checks use `acceptDownloads: false`, record download attempts and `.bin` requests, and launch headless Chromium with `--enable-gpu`.

## HTML documentation

When HTML documentation is requested, use clear hierarchy, semantic responsive markup, accessible contrast, keyboard-friendly controls and working interactions. Prefer self-contained offline files. Check links and desktop/narrow layouts before delivery.
