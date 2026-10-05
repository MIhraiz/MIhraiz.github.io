# Canopy v2

An independent copy of the complete working portfolio, made before rearranging the house. The agreed implementation plan is [PLAN.md](PLAN.md), with evidence and decisions in [PROGRESS.md](PROGRESS.md).

- Original: http://127.0.0.1:5173/house-study/
- Canopy v2: http://127.0.0.1:5174/house-study/
- Built v2 preview: http://127.0.0.1:4174/house-study/

`npm run local` starts only the v2 ports. `npm run build` builds this copy. `npm test` verifies the new route, isolation, geometry and browser experience. The preserved legacy 3D prototype can be checked with `npm run test:legacy`.

The original project is not a shared dependency. Source and assets were copied as independent files; node_modules was independently installed. `baseline-manifest.json` records 240 original hashes. `node scripts/verify-canopy-isolation.mjs` verifies they remain unchanged and that copied files do not resolve outside this folder. The initial git commit is a second baseline inside this copy. No deployment has been performed.

Generated reference artwork remains upscaled 4K atmosphere guidance. It is not evidence of photogrammetry reconstruction or native-4K scanned assets. Current geometry is a modeled interpretation and still needs user visual review.
