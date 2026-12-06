import json,numpy as np,cv2
W,H=960,540
def load(i):
    im=cv2.imread(f"public/frames/clip2/m/{i:04d}.webp")
    r=im[...,2].astype(np.float32)/255; g=im[...,1].astype(np.float32)/255
    f=np.clip(r-0.6*g,0,1)   # pink tubes emphasised
    return cv2.GaussianBlur(f,(0,0),1.5), im
ref=112
ref_quad=np.array([[0.257,0.226],[0.484,0.224],[0.484,0.346],[0.258,0.346]])*[W,H]
def track(start,rng):
    Hm={start:np.eye(3,dtype=np.float32)}
    prev,_=load(start); cur=np.eye(3,dtype=np.float32)
    for i in rng:
        img,_=load(i)
        warp=np.eye(3,dtype=np.float32)
        # ROI mask around current quad estimate (in reference frame coords -> use previous image coords)
        q=cv2.perspectiveTransform(ref_quad[None].astype(np.float32),cur)[0]
        mask=np.zeros((H,W),np.uint8); cv2.fillConvexPoly(mask,cv2.convexHull(q.astype(np.int32)),255)
        mask=cv2.dilate(mask,np.ones((41,41),np.uint8))
        try:
            _,warp=cv2.findTransformECC(prev,img,warp,cv2.MOTION_HOMOGRAPHY,(cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT,200,1e-6),mask,5)
        except cv2.error:
            warp=np.eye(3,dtype=np.float32); print("ECC fail",i)
        # ECC warp maps template(prev)->input(img) coords in OpenCV convention: img(x)=prev(W x) so points: p_prev = W p_img -> p_img = W^-1 p_prev
        cur=warp@cur
        Hm[i]=cur.copy(); prev=img
    return Hm
fw=track(ref,range(ref+1,160)); bw=track(ref,range(ref-1,92,-1))
allH={**bw,**fw}
out={}
for i,Hh in sorted(allH.items()):
    q=cv2.perspectiveTransform(ref_quad[None].astype(np.float32),Hh)[0]
    out[i]=(q/[W,H]).round(4).tolist()
json.dump(out,open('/tmp/claude-0/-home-claude/11a25412-ff49-5c7c-bca8-33a277aa9b39/scratchpad/neon_track.json','w'))
sel=[96,100,104,108,112,118,124,130,136,142,148,154]
tiles=[]
for i in sel:
    _,im=load(i); p=(np.array(out[i])*[W,H]).astype(np.int32); cv2.polylines(im,[p],True,(0,255,0),2)
    cv2.putText(im,str(i),(8,28),0,1,(0,255,255),2); tiles.append(cv2.resize(im[100:260,100:900],(640,128)))
cv2.imwrite('/tmp/claude-0/-home-claude/11a25412-ff49-5c7c-bca8-33a277aa9b39/scratchpad/neon_t.jpg',np.vstack([np.hstack(tiles[r*3:(r+1)*3]) if False else np.hstack(tiles[r*2:(r+1)*2]) for r in range(6)]))
