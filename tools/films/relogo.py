import numpy as np, glob, os, cv2, sys
stops=[(0,'8B92AC'),(.25,'9992B4'),(.5,'9E7994'),(.75,'C28871'),(1,'C5A478')]
veil=[(0,.44),(.25,.38),(.5,.28),(.75,.08),(1,0.0)]
def hexrgb(h): return np.array([int(h[j:j+2],16) for j in (0,2,4)])/255
def lerp(st,x):
    for (x0,a),(x1,b) in zip(st,st[1:]):
        if x<=x1:
            t=(x-x0)/(x1-x0); 
            return (a if isinstance(a,float) else hexrgb(a))*(1-t)+(b if isinstance(b,float) else hexrgb(b))*t
    return st[-1][1]
def lum(c): return 0.3*c[...,0]+0.59*c[...,1]+0.11*c[...,2]
def colorblend(base,top):
    d=lum(base)-lum(top); c=top+d[...,None]; l=lum(c); n=c.min(-1); x=c.max(-1)
    c=np.where((n<0)[...,None], l[...,None]+(c-l[...,None])*l[...,None]/np.maximum(l-n,1e-6)[...,None], c)
    c=np.where((x>1)[...,None], l[...,None]+(c-l[...,None])*(1-l)[...,None]/np.maximum(x-l,1e-6)[...,None], c)
    return c
def goldmask(rgb):
    hsv=cv2.cvtColor((rgb*255).astype(np.uint8),cv2.COLOR_RGB2HSV).astype(np.float32)
    h,s,v=hsv[...,0]*2,hsv[...,1]/255,hsv[...,2]/255
    m=((h>20)&(h<60)&(s>0.25)).astype(np.float32)
    return cv2.GaussianBlur(m,(3,3),0)
def run(src,dst):
    os.makedirs(dst,exist_ok=True)
    fs=sorted(glob.glob(src+'/*.png'))
    # logo extent from a fully drawn frame
    ref=cv2.imread(fs[len(fs)//2])[...,::-1].astype(np.float32)/255
    m=goldmask(ref); m[int(ref.shape[0]*0.47):]=0; ys,xs=np.where(m>0.5); x0,x1=xs.min(),xs.max()
    W=ref.shape[1]
    xn=np.clip((np.arange(W)-x0)/max(1,x1-x0),0,1)
    G=np.array([lerp(stops,x) for x in xn]); V=np.array([lerp(veil,x) for x in xn])
    for f in fs:
        im=cv2.imread(f)[...,::-1].astype(np.float32)/255
        m=goldmask(im)
        top=np.broadcast_to(G[None],im.shape)
        c=colorblend(im,top)*(1-V[None,:,None])*0.68*1.15
        c=np.clip(c,0,1)
        out=im*(1-m[...,None])+c*m[...,None]
        cv2.imwrite(dst+'/'+os.path.basename(f),(out[...,::-1]*255+.5).astype(np.uint8))
    print(src,len(fs),x0,x1)
run('/home/claude/vid/cap/orig/end','/home/claude/v6/orig2/end')
