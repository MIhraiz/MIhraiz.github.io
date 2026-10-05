"""Package glTF mesh buffers into JSON so download managers see no .bin requests."""
from pathlib import Path
import base64,hashlib,json
from urllib.parse import unquote

root=Path(__file__).resolve().parents[1]/'public/cinematic-v2/models'
records=[]
for source in sorted(root.glob('*/model.gltf')):
    folder=source.parent.resolve()
    model=json.loads(source.read_text(encoding='utf-8'))
    buffers=[]
    for buffer in model.get('buffers',[]):
        uri=buffer.get('uri','')
        if uri.startswith('data:'):continue
        path=(folder/unquote(uri)).resolve()
        path.relative_to(folder) # Only the selected asset's own local files.
        data=path.read_bytes()
        assert len(data)>=buffer['byteLength'], f'Truncated mesh buffer: {path.name}'
        buffers.append({'source':uri,'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()})
        buffer['uri']='data:application/gltf-buffer;base64,'+base64.b64encode(data).decode('ascii')
    dest=folder/'model-embedded.gltf'
    dest.write_text(json.dumps(model,separators=(',',':')),encoding='utf-8')
    assert all(b.get('uri','').startswith('data:') for b in model.get('buffers',[]))
    records.append({'asset':folder.name,'original':'model.gltf','runtime':'model-embedded.gltf','buffers':buffers,'runtimeBytes':dest.stat().st_size,'runtimeSHA256':hashlib.sha256(dest.read_bytes()).hexdigest()})
    print(f'{folder.name}: {len(buffers)} embedded buffers; no external binary buffer URLs')
(root/'embedded-buffers.json').write_text(json.dumps(records,indent=2),encoding='utf-8')
