"""Download a small, attributed CC0 material set for the real 3D scene."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import urllib.request,json,hashlib
root=Path(__file__).resolve().parents[1]/'cinematic-v2/assets/materials'
root.mkdir(parents=True,exist_ok=True)
assets={'oak':'fine_grained_wood','plaster':'white_plaster_02','bark':'bark_brown_02','ground':'forest_ground_04'}
manifest=root/'sources.json'
old={r['file']:r for r in json.loads(manifest.read_text())} if manifest.exists() else {}
def read(url):
    return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 PortfolioLocalPreview/1.0'}),timeout=60)
jobs=[]
for name,asset in assets.items():
    data=json.load(read('https://api.polyhaven.com/files/'+asset))
    for kind,keys in {'color':['diff','Diffuse'],'normal':['nor_gl'],'roughness':['rough','Rough']}.items():
        key=next(k for k in keys if k in data)
        item=data[key]['1k']['jpg']
        jobs.append({'material':name,'type':kind,'asset':asset,'url':item['url'],'file':f'{name}-{kind}.jpg','license':'CC0','source':'https://polyhaven.com/a/'+asset})
def fetch(job):
    dest=root/job['file']
    if not dest.exists() or old.get(job['file'],{}).get('url')!=job['url']:dest.write_bytes(read(job['url']).read())
    job['sha256']=hashlib.sha256(dest.read_bytes()).hexdigest()
    print(job['file'],dest.stat().st_size,flush=True)
    return job
with ThreadPoolExecutor(max_workers=4) as pool:records=list(pool.map(fetch,jobs))
(root/'sources.json').write_text(json.dumps(records,indent=2),encoding='utf-8')
