import json,io,base64
from PIL import Image
m=json.load(open('src/data/manifest.json'))
STEP,W,Q=3,576,42
out={}
for c in m['clips']:
    arr=[]
    for f in range(1,c['frames']+1,STEP):
        im=Image.open(f"public/frames/{c['name']}/m/{f:04d}.webp").convert('RGB')
        im=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS)
        b=io.BytesIO(); im.save(b,'WEBP',quality=Q,method=4)
        arr.append(base64.b64encode(b.getvalue()).decode())
    out[c['name']]=arr
json.dump({'step':STEP,'frames':out},open('scripts/preview/frames.json','w'))
print(sum(len(x) for a in out.values() for x in a)/1e6,'MB b64')
