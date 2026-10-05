"""Create honestly labelled 4K masters from the generated native room artwork.

Local prerequisite: opencv-contrib-python-headless, Pillow. The optional project
test-results/art-tools directory is used when installed there to avoid modifying
the user's global Python environment. No child processes or visible windows.
"""
from pathlib import Path
import hashlib
import json
import sys
import time
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'test-results/art-tools'))
import cv2
from PIL import Image

MODEL_URL = 'https://raw.githubusercontent.com/Saafke/FSRCNN_Tensorflow/master/models/FSRCNN_x3.pb'
model = ROOT / 'test-results/art-tools/FSRCNN_x3.pb'
model.parent.mkdir(parents=True, exist_ok=True)
if not model.exists():
    model.write_bytes(urllib.request.urlopen(MODEL_URL, timeout=30).read())
cv2.setNumThreads(4)
sr = cv2.dnn_superres.DnnSuperResImpl_create()
sr.readModel(str(model))
sr.setModel('fsrcnn', 3)
manifest_path = ROOT / 'cinematic/production/room-manifest.json'
manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
dest = ROOT / 'cinematic/assets/production'
dest.mkdir(parents=True, exist_ok=True)
for room in manifest['rooms']:
    source = ROOT / 'cinematic/production/drafts' / f"{room['id']}-native-1672x941.png"
    if not source.exists():
        raise FileNotFoundError(source)
    started = time.monotonic()
    native = cv2.imread(str(source))
    height, width = native.shape[:2]
    outputs=[dest / f"{room['id']}-4k.png",dest / f"{room['id']}-4k.webp",dest / f"{room['id']}-preview.webp"]
    cached=all(p.exists() and p.stat().st_mtime>=source.stat().st_mtime for p in outputs)
    if not cached:
        enhanced = sr.upsample(native)
        enhanced = cv2.resize(enhanced, (3840, 2160), interpolation=cv2.INTER_AREA)
        image = Image.fromarray(cv2.cvtColor(enhanced, cv2.COLOR_BGR2RGB))
        image.save(outputs[0], optimize=True)
        image.save(outputs[1], quality=91, method=6)
        image.resize((1920, 1080), Image.Resampling.LANCZOS).save(outputs[2], quality=88, method=6)
    assert Image.open(dest / f"{room['id']}-4k.png").size == (3840, 2160)
    room.update({
        'asset': f"assets/production/{room['id']}-4k.webp",
        'master': f"assets/production/{room['id']}-4k.png",
        'preview': f"assets/production/{room['id']}-preview.webp",
        'source': str(source.relative_to(ROOT / 'cinematic')).replace('\\', '/'),
        'generationStatus': 'generated-and-upscaled',
        'resolution': [3840, 2160],
        'nativeResolution': [width, height],
        'resolutionType': 'upscaled',
        'sourceSHA256': hashlib.sha256(source.read_bytes()).hexdigest(),
        'webpBytes': (dest / f"{room['id']}-4k.webp").stat().st_size,
    })
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding='utf-8')
    print(f"{room['id']}: {width}x{height} -> 3840x2160, {time.monotonic()-started:.1f}s", flush=True)
manifest['status'] = 'artwork-complete'
manifest['target']['nativeRequired'] = False
manifest['authorization'] = 'User explicitly accepted 4K upscaling after native tool resolution was verified.'
manifest['upscaling'] = {
    'method': 'FSRCNN neural x3 super-resolution, then area downsampling to UHD',
    'modelURL': MODEL_URL,
    'modelSHA256': hashlib.sha256(model.read_bytes()).hexdigest(),
    'notice': 'These are upscaled 4K masters, not native 4K generations. Upscaling does not establish new factual detail.',
}
manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding='utf-8')
print('Verified all 9 room masters at 3840 x 2160.', flush=True)
