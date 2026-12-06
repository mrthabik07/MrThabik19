#!/usr/bin/env python3
"""
Dev tool. Turns screens_raw.json (per-frame tracked quads, clip1/3/4/5) + neon_track (clip2)
into src/data/screens.json: for every clip a visible frame range and corner KEYFRAMES every 6 frames.
The runtime interpolates keyframes per frame (see src/lib/screens.ts).
Corner order: TL, TR, BR, BL, normalised to the source frame (0..1).
"""
import json, numpy as np, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
raw = json.load(open(ROOT/"src/data/screens_raw.json"))
STEP = 6
def smooth(a, r=3):
    out = a.copy()
    for k in range(len(a)): out[k] = a[max(0,k-r):k+r+1].mean(axis=0)
    return out
def runs(valid):
    best=(0,-1); s=None
    for i,v in enumerate(list(valid)+[False]):
        if v and s is None: s=i
        if not v and s is not None:
            if i-s > best[1]-best[0]+1: best=(s,i-1)
            s=None
    return best
res = {}
# bounds: (min frame idx (0-based), aspect range)
RULES = {"clip1": (0,(1.6,3.4)), "clip3": (0,(1.5,3.2)), "clip4": (90,(1.5,2.4)), "clip5": (135,(1.8,3.6))}
for name,(min_i,(amin,amax)) in RULES.items():
    d = raw[name]; n = d["frames"]; valid=[]; Q=np.zeros((n,4,2))
    for i in range(n):
        q = d["quad"][i]
        if not d["ok"][i] or q[0][0] is None or d["touch"][i] or i<min_i: valid.append(False); continue
        q = np.array(q,float); Q[i]=q
        w=(np.linalg.norm(q[1]-q[0])+np.linalg.norm(q[2]-q[3]))/2*16/9
        h=(np.linalg.norm(q[3]-q[0])+np.linalg.norm(q[2]-q[1]))/2
        valid.append(amin <= w/h <= amax)
    s,e = runs(valid); sm = smooth(Q[s:e+1])
    frames = list(range(s,e+1,STEP)); 
    if frames[-1]!=e: frames.append(e)
    keys = [[f+1]+[round(float(v),4) for v in sm[f-s].reshape(-1)] for f in frames]
    res[name] = {"start":s+1,"end":e+1,"keys":keys}
    print(name, "range", s+1, e+1, "keys", len(keys))
# clip2 neon: manual keys 100 + ECC 112..150
neon = json.load(open(ROOT/"src/data/neon_track.json")); neon = {int(k):v for k,v in neon.items()}
manual100 = [[0.235,0.236],[0.428,0.232],[0.430,0.344],[0.236,0.348]]
keys = [[100]+[v for p in manual100 for v in p]]
for f in range(112,151,6): keys.append([f]+[round(v,4) for p in neon[f] for v in p])
res["clip2"] = {"start":100,"end":148,"keys":keys}
print("clip2 range 100 148 keys", len(keys))
json.dump(res, open(ROOT/"src/data/screens.json","w"), separators=(",",":"))
