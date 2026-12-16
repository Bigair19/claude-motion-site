# foreground cumulus banks with real transparency (hero "clouds parting" layer)
import numpy as np, cv2, sys
W,H,side,seed,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],int(sys.argv[4]),sys.argv[5]
rng=np.random.default_rng(seed)
A=np.zeros((H,W),np.float32); L=np.zeros((H,W),np.float32)   # alpha, light
def blob(cx,cy,r):
    x0,x1,y0,y1=int(max(0,cx-r)),int(min(W,cx+r)),int(max(0,cy-r)),int(min(H,cy+r))
    if x1<=x0 or y1<=y0: return
    yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32); d=np.sqrt((xx-cx)**2+(yy-cy)**2)/r
    a=np.clip(1-d,0,1)**.55
    lit=np.clip(.55-(yy-cy)/r*.6+(-(xx-cx)/r*.12 if side=='l' else (xx-cx)/r*.12),0,1)
    sub=A[y0:y1,x0:x1]; new=a+sub*(1-a)
    L[y0:y1,x0:x1]=(L[y0:y1,x0:x1]*sub*(1-a)+lit*a)/np.maximum(new,1e-4); A[y0:y1,x0:x1]=new
for k in range(260):
    t=rng.random()                      # 0 = outer edge, 1 = toward centre
    u=t*.62 if side=='l' else 1-t*.62
    ridge=H*(.38+.5*t**1.6)             # bank rises at the outer edge
    cy=ridge+rng.random()*H*.6; r=W*(.05+.09*rng.random())*(1.1-.5*t)
    blob(u*W+rng.normal(0,W*.02),cy,r)
# soft wisps
A=cv2.GaussianBlur(A,(0,0),W/700)
n=cv2.GaussianBlur(rng.random((H//8,W//8)).astype(np.float32),(0,0),2); n=cv2.resize(n,(W,H))
L=np.clip(L+(n-.5)*.25,0,1)
white=np.array([255,253,255],np.float32); shade=np.array([226,214,246],np.float32); pink=np.array([246,212,228],np.float32)
y=np.linspace(0,1,H,dtype=np.float32)[:,None,None]
col=shade+(white-shade)*L[...,None]; col=col*(1-.3*y)+pink*.3*y
bgr=np.clip(col[...,::-1],0,255).astype(np.uint8)
cv2.imwrite(out,np.dstack([bgr,(np.clip(A,0,1)*255).astype(np.uint8)]),[cv2.IMWRITE_WEBP_QUALITY,88])
