# Full-house artwork and local tour

All nine scenes were generated using the **built-in GPT image-generation tool**, then upscaled with the user's approval. No paid API fallback or account linking was used. Generation and upscaling are separate steps; the output dimensions do not imply native 4K detail.

## Deliverables

| Scene | Lossless 3840 × 2160 master | Original dimensions |
| --- | --- | --- |
| Cabin and vegetable garden | [exterior-4k.png](../assets/production/exterior-4k.png) | 1672 × 940 |
| Generalist welcome certificate | [welcome-4k.png](../assets/production/welcome-4k.png) | 1672 × 941 |
| Shipped products and prototypes | [products-4k.png](../assets/production/products-4k.png) | 1672 × 941 |
| Mobile studio | [mobile-4k.png](../assets/production/mobile-4k.png) | 1672 × 941 |
| Full-stack workshop | [freelance-4k.png](../assets/production/freelance-4k.png) | 1672 × 941 |
| Tree staircase | [stairs-4k.png](../assets/production/stairs-4k.png) | 1672 × 941 |
| Backend systems workshop | [backend-4k.png](../assets/production/backend-4k.png) | 1672 × 941 |
| Gaming and development room | [games-4k.png](../assets/production/games-4k.png) | 1672 × 941 |
| Hearth | [hearth-4k.png](../assets/production/hearth-4k.png) | 1672 × 941 |

Every master has a matching `-4k.webp` and `-preview.webp` browser asset. Previews are 1920 × 1080. Native drafts remain in `drafts/`; the exterior draft's filename retains the original requested 941-pixel height, but the manifest correctly records its measured 940-pixel height.

## Final prompt specifications

The [scene-by-scene brief](BRIEF.md) records the shared art direction, camera framing, props and exclusions. These are the retained prompt specifications, not a verbatim transcript of every generation call.

Shared specification: generate one wide 16:9 cinematic fantasy environment per scene. Use a compact inhabited woodland cabin with aged honey-oak beams, rounded timber arches, ochre plaster, warm brass, moss-green accents and consistent late-afternoon forest light. Preserve human scale, coherent furniture, contact shadows, clear doorways and physically supported objects. Frame the room at eye level with a quieter area for live captions. Aim for tactile, realistic fantasy-production quality with restrained painterly warmth. No people, watermarks, floating labels, giant mushrooms, oversized furniture, plastic materials or extreme wide-angle distortion. Keep product screens and plaques available for accurate live content. Request the highest supported output resolution and measure the saved file.

The nine room-specific specifications, in tour order, are the nine sections in [BRIEF.md](BRIEF.md). Original product marks are added in HTML, not invented by the image generator. Admin and game screens are illustrative interfaces, not screenshots or evidence of shipped features.

## Upscaling

`scripts/upscale-room-art.py` runs OpenCV's FSRCNN x3 model, then downsamples to exact UHD using area filtering. PNG masters are lossless. WebPs use quality 91; the 1080p previews use quality 88. The script verifies output dimensions and stores source/model SHA-256 hashes in [room-manifest.json](room-manifest.json).

The model is the FSRCNN x3 export from [Saafke/FSRCNN_Tensorflow](https://github.com/Saafke/FSRCNN_Tensorflow). Local dependencies are `opencv-contrib-python-headless` and Pillow; this workspace's isolated optional dependency location is `test-results/art-tools/`. The original generated sources remain unchanged.

## Motion and format

The current experience is an illustrated cinematic tour. Each room is a complete image with live content overlays. A subtle whole-image drift stops when hovering or focusing a device. Room changes use a short focus dissolve with decoded incoming artwork underneath the outgoing frame. Reduced-motion mode switches immediately. Scroll, keyboard, room index and playback share the same room sequence.

This pass completes the artwork conversion and room content integration. It does **not** produce a continuously opening door, connected animated footage, depth-correct parallax or a reconstructed 3D house. The former door-projection proof is archived separately because its perspective and patching were not satisfactory. A physically continuous camera journey remains a separate production step requiring consistent geometry or connected rendered footage.

## Verification

`npm run build` and `npm run test:cinematic` validate the current tour. Browser checks cover all nine rooms at desktop and mobile sizes, actual 4K desktop image loading, all case-study dialogs, product hotspots, direct and rapid navigation, forward/reverse scrolling, autoplay/pause, continuous image coverage during transitions, and reduced motion. Screenshots are saved to `test-results/room-tour/` for visual review. All work remains local.
