import numpy as np, cv2, sys
W,H=int(sys.argv[1]),int(sys.argv[2]); out=sys.argv[3]; seed=int(sys.argv[4]) if len(sys.argv)>4 else 3
rng=np.random.default_rng(seed)
def fbm(w,h,base=6,oct=7):
    acc=np.zeros((h,w),np.float32); amp=1; tot=0
    for o in range(oct):
        n=base*2**o; g=rng.random((max(2,int(n*h/w))+3,n+3)).astype(np.float32)
        r=cv2.resize(g,(w+int(w/n*3),h+int(h/(n*h/w+1e-9)*3) if False else h),interpolation=cv2.INTER_CUBIC)[:h,:w] if False else cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC)
        acc+=r*amp; tot+=amp; amp*=.55
    return acc/tot
y=np.linspace(0,1,H,dtype=np.float32)[:,None]
n=fbm(W,H)
# cloud density rises toward bottom, a few wisps up top
dens=n + (y-.55)*.55
c=np.clip((dens-.42)/.18,0,1); c=c*c*(3-2*c)
n2=fbm(W,H,base=4,oct=6); wisp=np.clip((n2-.6)/.15,0,1)*np.clip(1-y*1.6,0,1)*.55
c=np.maximum(c,wisp)
# shading: light from top -> darker undersides via shifted density
sh=np.roll(dens,int(H*.01),axis=0); shade=np.clip((sh-dens)*6+.5,0,1)
top=np.array([196,206,246],np.float32); mid=np.array([226,212,246],np.float32); bot=np.array([250,206,224],np.float32)
sky=np.where(y<.55,top+(mid-top)*(y/.55),mid+(bot-mid)*((y-.55)/.45))
sky=np.broadcast_to(sky,(H,W,3)) if sky.shape[1]==1 else sky
cw=np.array([255,250,253],np.float32); cp=np.array([246,196,218],np.float32); cb=np.array([206,196,240],np.float32)
cloud=cw[None,None]*(1-shade[...,None])*0+ (cw*(.86)+cp*.14)[None,None]*np.ones((H,W,1),np.float32)
cloud=cloud*(1-.42*shade[...,None])+ (cb[None,None]*.35*shade[...,None])
cloud=cloud*(0.85+.15*(1-y))[...,None] + cp[None,None]*.15*y[...,None]
img=np.broadcast_to(sky.reshape(H,1,3) if sky.ndim==2 else sky,(H,W,3))*(1-c[...,None])+cloud*c[...,None]
img=cv2.GaussianBlur(img,(0,0),W/1600)
bgr=np.clip(img[...,::-1],0,255).astype(np.uint8)
cv2.imwrite(out,bgr,[cv2.IMWRITE_JPEG_QUALITY,92] if out.endswith('.jpg') else [cv2.IMWRITE_WEBP_QUALITY,86])
