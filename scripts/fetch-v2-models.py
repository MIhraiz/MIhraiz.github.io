"""Fetch selected CC0, fully modeled furnishings; keep glTF dependencies local."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import urllib.request,json,hashlib,runpy
root=Path(__file__).resolve().parents[1]/'public/cinematic-v2/models'
root.mkdir(parents=True,exist_ok=True)
assets=['ArmChair_01','fern_02','vintage_oil_lamp','book_encyclopedia_set_01','potted_plant_01','gothic_coffee_table']
def read(url):return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 PortfolioLocalPreview/1.0'}),timeout=90)
records=[]
for asset in assets:
    data=json.load(read('https://api.polyhaven.com/files/'+asset))
    item=data['gltf']['1k']['gltf']
    folder=root/asset;folder.mkdir(exist_ok=True)
    jobs=[('model.gltf',item)]+list(item.get('include',{}).items())
    def fetch(job):
        name,info=job;dest=folder/name;dest.parent.mkdir(parents=True,exist_ok=True)
        if not dest.exists():dest.write_bytes(read(info['url']).read())
        return {'file':name,'url':info['url'],'bytes':dest.stat().st_size,'sha256':hashlib.sha256(dest.read_bytes()).hexdigest()}
    with ThreadPoolExecutor(max_workers=4) as pool:files=list(pool.map(fetch,jobs))
    records.append({'id':asset,'source':'https://polyhaven.com/a/'+asset,'license':'CC0','files':files})
    (root/'sources.json').write_text(json.dumps(records,indent=2),encoding='utf-8')
    print(asset,sum(f['bytes'] for f in files),flush=True)
runpy.run_path(str(Path(__file__).with_name('embed-v2-buffers.py')),run_name='__main__')
