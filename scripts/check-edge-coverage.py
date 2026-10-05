"""Compare actual raster edge coverage in a controlled Playwright render."""
from pathlib import Path
from collections import Counter
import json
from PIL import Image
root=Path(__file__).resolve().parents[1]/'test-results/edge-rendering'
report={}
for mode in ['original','production']:
    with Image.open(root/f'coverage-{mode}.png') as image:
        counts=Counter(image.convert('L').tobytes())
    white=max(counts)
    fractional=sum(count for value,count in counts.items() if 3<value<white-3)
    report[mode]={'whiteLevel':white,'edgeCoveragePixels':fractional}
assert report['production']['edgeCoveragePixels']>report['original']['edgeCoveragePixels']+100, report
(root/'coverage-report.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps(report))
