#!/usr/bin/env python3
"""
Dev tool (output committed in src/data/flashes.json).
Detects muzzle-flash ONSET frames in shotA / shotB from brightness spikes:
  signal(frame) = number of near-white (shotA) / hot orange-white (shotB) pixels in a window around the muzzle
  onset         = signal jumps above THRESH after the previous frame was below it.
Frames are 1-based and refer to the original clip frame numbers.
Requires: python3, opencv-python, numpy.   Usage: python3 scripts/detect-flashes.py
"""
import json, numpy as np, cv2
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
def frame(clip, i): return cv2.imread(str(ROOT/f"public/frames/{clip}/m/{i:04d}.webp"))

def sig_shotA(i):
    im = frame("shotA", i); h, w = im.shape[:2]
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)[int(.3*h):int(.65*h), int(.5*w):int(.92*w)]
    return int((g > 250).sum())

def sig_shotB(i):
    im = frame("shotB", i); h, w = im.shape[:2]
    x1 = 0.70 if i < 120 else 0.92          # first burst: keep target sparks (x>0.7) out of the window
    b,g,r = [im[int(.2*h):int(.5*h), int(.45*w):int(x1*w), k].astype(int) for k in range(3)]
    return int(((r > 245) & (g > 190)).sum())

def onsets(sig, n, thresh):
    s = [sig(i) for i in range(1, n+1)]
    return [i+1 for i in range(n) if s[i] > thresh and (i == 0 or s[i-1] <= thresh)]

man = {c["name"]: c for c in json.load(open(ROOT/"src/data/manifest.json"))["clips"]}
out = {"shotA": onsets(sig_shotA, man["shotA"]["frames"], 1000),
       "shotB": onsets(sig_shotB, man["shotB"]["frames"], 1000)}
# shotB frame 46 dips to ~half intensity between two flashes -> treated as a separate shot at 47 by the threshold
json.dump(out, open(ROOT/"src/data/flashes.json", "w"))
print(out)
