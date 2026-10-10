# Gaming shelf miniatures

Retrieved and checked on 2026-10-10. These are original fantasy characters, **not Geralt or Naruto**. The fallback choice has not received specific visual approval from the user.

| Local file | Display name | Creator/source | License | Size / triangles |
| --- | --- | --- | --- | --- |
| `kenney-human-embedded.gltf` | Human adventurer miniature | [Kenney — Mini Dungeon 2.0](https://kenney.nl/assets/mini-dungeon) | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) | 246,074 bytes / 465 triangles |
| `kenney-orc-embedded.gltf` | Orc miniature | [Kenney — Mini Dungeon 2.0](https://kenney.nl/assets/mini-dungeon) | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) | 221,487 bytes / 374 triangles |

Creator: [Kenney](https://kenney.nl/). Direct creator download used: https://kenney.nl/media/pages/assets/mini-dungeon/6cd72dc849-1785314274/kenney_mini-dungeon.zip

The source page identifies the pack as CC0; the original archive's `License.txt` is retained alongside the models. Kenney permits personal, educational and commercial use and explicitly says credit is optional. A courteous credit is: “Mini Dungeon figures by Kenney — CC0.” Do not imply the creator endorses this portfolio.

## Packaging and placement

Selected `Models/GLB format/character-human.glb` and `character-orc.glb` from the original archive. Converted their GLB binary chunks into embedded base64 glTF buffers, embedded any referenced PNG image, removed animation clip declarations for stationary shelf display, and added a source credit in `asset.copyright`. Geometry, skinning, materials and default poses are preserved. There are no external image/buffer URLs, runtime CDN dependencies or separate `.bin` files.

These stylized, deliberately blocky figures suit toy/collectible display. Both face +Z and use +Y up. Their source heights are approximately 0.7553 and 0.7803 units; use the shared modelAsset height normalization and ground their final bounds on the shelf. Suggested miniature height: 0.30–0.38 m. Source arms extend sideways, so budget a width similar to each miniature's height; do not crowd neighboring objects. Keep the static pose rather than trying to play removed animation clips.

`preview.png` shows the actual packaged assets rendered through Three.js. `validation.json` records measured source bounds and a successful headless Chromium load with `--enable-gpu`, `acceptDownloads: false`, and no recorded page errors, download events or `.bin` requests. This isolated check does not validate final room lighting, shelf placement or user approval.

## Recognizable-character candidates not imported

- [Geralt of Rivia (low poly), Götz von Berlichingen](https://sketchfab.com/3d-models/geralt-of-rivia-low-poly-f5eef93ac7ab4aa68ffe66df05312d4c): search metadata lists CC Attribution and 13.5k triangles. Official model-page retrieval returned HTTP 403, so actual download access and asset contents could not be checked.
- [Naruto Shippuden — Naruto, 3D Resource](https://sketchfab.com/3d-models/naruto-shippuden-naruto-ea2e5dff481243b9973f2bb34a384031): search metadata lists CC Attribution and 3.5k triangles. Official model-page retrieval returned HTTP 403, so actual download access and asset contents could not be checked.

Neither candidate was downloaded, scraped from a viewer, or represented as CC0. A model upload's license does not by itself resolve all rights in an existing game/anime character.
