#!/usr/bin/env python3
"""
Dev tool (already run; output committed in src/data/screens.json).
Tracks the four corners of each bright 'screen' in clip1/3/4/5 on every frame:
  threshold bright+unsaturated pixels -> biggest blob in a search window -> convex hull
  -> 4 extreme points (TL=min x+y, BR=max x+y, TR=max x-y, BL=min x-y)
  -> temporal median + smoothing. Corners are normalised to the 1920x1080 frame (0..1)
  and may lie outside 0..1 when the screen is cropped by the frame edge.
Requires: python3, opencv-python, numpy.   Usage: python3 scripts/track-screens.py
"""
import json, sys, numpy as np, cv2
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
man = {c["name"]: c for c in json.load(open(ROOT/"src/data/manifest.json"))["clips"]}

# name -> (min V, max S, search window x0,y0,x1,y1 (normalised), channel mode)
CFG = {
 "clip1": dict(vmin=225, smax=60,  win=(0.55,0.0,1.0,0.5)),
 "clip3": dict(vmin=215, smax=95,  win=(0.0,0.0,1.0,0.65)),
 "clip4": dict(vmin=200, smax=35,  win=(0.0,0.0,1.0,0.75)),
 "clip5": dict(vmin=210, smax=120, win=(0.0,0.0,1.0,0.5)),
}
def quad_from_hull(pts):
    s = pts[:,0]+pts[:,1]; d = pts[:,0]-pts[:,1]
    return np.array([pts[s.argmin()], pts[d.argmax()], pts[s.argmax()], pts[d.argmin()]], float)  # TL TR BR BL

def detect(img, cfg):
    h, w = img.shape[:2]
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    m = ((hsv[...,2] >= cfg["vmin"]) & (hsv[...,1] <= cfg["smax"])).astype(np.uint8)*255
    x0,y0,x1,y1 = cfg["win"]; win = np.zeros_like(m); win[int(y0*h):int(y1*h), int(x0*w):int(x1*w)] = 255
    m = cv2.bitwise_and(m, win)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5,5),np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3,3),np.uint8))
    cs,_ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cs: return None
    c = max(cs, key=cv2.contourArea)
    area = cv2.contourArea(c)/(w*h)
    if area < 0.004: return None
    hull = cv2.convexHull(c)[:,0,:].astype(float)
    q = quad_from_hull(hull)
    touches = bool((hull[:,0].min()<=1) or (hull[:,0].max()>=w-2) or (hull[:,1].min()<=1) or (hull[:,1].max()>=h-2))
    q[:,0]/=w; q[:,1]/=h
    return q, area, touches

out = {}
for name, cfg in CFG.items():
    n = man[name]["frames"]; raw=[]; ok=[]; touch=[]
    for i in range(1, n+1):
        img = cv2.imread(str(ROOT/f"public/frames/{name}/m/{i:04d}.webp"))
        r = detect(img, cfg)
        if r is None: raw.append(None); ok.append(False); touch.append(False)
        else: raw.append(r[0]); ok.append(True); touch.append(r[2])
    # fill + smooth (median 5 then moving average 5)
    arr = np.array([r if r is not None else np.full((4,2),np.nan) for r in raw])
    sm = arr.copy()
    for k in range(n):
        lo,hi=max(0,k-3),min(n,k+4)
        sm[k]=np.nanmedian(arr[lo:hi],axis=0) if ok[k] else np.nan
    out[name] = dict(frames=n, ok=ok, touch=touch, quad=np.where(np.isnan(sm),None,np.round(sm,5)).tolist())
    print(name, "detected", sum(ok), "/", n, " touching-edge", sum(touch))
json.dump(out, open(ROOT/"src/data/screens_raw.json","w"))
