import json,io,os
from PIL import Image
m=json.load(open('src/data/manifest.json'))
os.makedirs('scripts/preview/packs',exist_ok=True)
LIM=13.5e6; man={}; tot=0
for c in m['clips']:
    name=c['name']; packs=[]; buf=io.BytesIO(); ent=[]; pi=0
    def flush():
        global pi,buf
        if buf.tell():
            open(f'scripts/preview/packs/{name}_{pi}.webp','wb').write(buf.getvalue()); pi+=1; buf=io.BytesIO()
    for f in range(1,c['frames']+1):
        im=Image.open(f"public/frames/{name}/d/{f:04d}.webp").convert('RGB')
        b=io.BytesIO(); im.save(b,'WEBP',quality=78,method=4); d=b.getvalue()
        if buf.tell()+len(d)>LIM: flush()
        ent.append([pi,buf.tell(),len(d)]); buf.write(d); tot+=len(d)
    flush(); man[name]={'packs':pi,'frames':ent}
json.dump(man,open('scripts/preview/packs/manifest.json','w'))
print(tot/1e6,'MB')
