# Active 3D assets

- `materials/`: used local colour/normal maps from Poly Haven, credited in sources.json (CC0), plus the cabinet-reference image used for existing UV texture patches.
- `art/hearth-landscape.webp`: the existing generated tree-house painting above the hearth.
- `products/`: the supplied product logos used by the published collection and workshop. `kswatch.svg` is the user's own KSwatch symbol, copied unchanged from https://mihraiz.github.io/KSwatch/assets/logo/kswatch-symbol.svg on 2026-12-09.
- `posters/`: runtime game/development artwork, with direct source URLs and credits in SOURCES.md. Source-only duplicates have been removed; the native Witcher wallpaper remains available at its recorded publisher URL.
- `figures/`: embedded Kenney Human/Orc models, with CC0 license and sources retained.

Chair and fern geometry lives in `public/models/` so their relative texture URLs remain intact in the static build. Each model embeds its buffer; standalone `.bin` files and unused models were removed. Source attribution records can mention historical download names without those files being shipped.
