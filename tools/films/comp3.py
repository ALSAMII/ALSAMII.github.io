"""Compositor for the Roya intro films.
A film is a list of clips on one timeline (seconds). Each clip:
  dict(s=start, e=end, src=..., crop0=(x,y,w,h), crop1=..., xin=crossfade-in seconds,
       fin=fade from black, fout=fade to black, ease='io'|'lin', seq=True for frame lists)
src: a PNG path (still) or a list of paths (sequence played across the clip).
Crops are in the 1440x810 page space; sources may be 2880x1620 (pages) or 1920x1080 (film frames).
"""
import cv2, numpy as np, subprocess, glob, os, sys
W,H=1920,1080; FPS=24
if os.environ.get('FILM4K'): W,H,FPS=3840,2160,30   # the About film in 4K at 30 frames a second
FULL=(0,0,1440,810)
GAMMA=0.86
LUT=np.array([min(255,round(255*((i/255)**GAMMA)*1.0)) for i in range(256)],np.uint8)
_cache={}
def load(p):
    if p in _cache: return _cache[p]
    im=cv2.imread(p,cv2.IMREAD_COLOR)
    if len(_cache)>40: _cache.pop(next(iter(_cache)))
    _cache[p]=im; return im
def ease(t,k):
    t=min(1,max(0,t))
    if k=='lin': return t
    return t*t*(3-2*t) if k=='io' else (1-(1-t)**3 if k=='out' else t)
def render_clip(c,t):
    lt=(t-c['s'])/max(1e-6,(c['e']-c['s']))
    src=c['src']
    im=None
    if isinstance(src,list):
        a=c.get('seq_s',c['s']); b=c.get('seq_e',c['e'])
        u=ease((t-a)/max(1e-6,b-a),c.get('seq_ease','io'))
        if c.get('smooth'):
            im=smooth_frame(src,u*(len(src)-1)); p=None
        else:
            p=src[min(len(src)-1,int(round(u*(len(src)-1))))]
    else: p=src
    if im is None: im=load(p)
    sh,sw=im.shape[:2]; k=sw/1440.0
    c0=c.get('crop0',FULL); c1=c.get('crop1',c0)
    ka=c.get('mv_s',c['s']); kb=c.get('mv_e',c['e'])
    u=ease((t-ka)/max(1e-6,kb-ka),c.get('ease','io'))
    x,y,w,h=[c0[i]+(c1[i]-c0[i])*u for i in range(4)]
    if abs(w-1440)<0.01 and abs(h-810)<0.01 and x==0 and y==0:
        out=im if (sw,sh)==(W,H) else cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA if sw>W else cv2.INTER_LANCZOS4)
    else:
        # sub-pixel crop via affine warp, so slow zooms do not step
        sx=W/(w*k); sy=H/(h*k)
        M=np.float32([[sx,0,-x*k*sx],[0,sy,-y*k*sy]])
        interp=cv2.INTER_AREA if sx<1 else cv2.INTER_CUBIC
        if sx<1:
            # downscale: resize whole, then warp at remaining scale
            out=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_LINEAR)
        else:
            out=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC)
    if c.get('ring'):
        out=draw_ring(out.copy(),c['ring'],t,(x,y,w,h))
    for rg in c.get('rings',()):
        out=draw_ring(out.copy(),rg,t,(x,y,w,h))
    return out
def draw_ring(img,ring,t,crop):
    # ring=(cx,cy,r,t_on,t_off) in page space: a gold ring drawn on, held with a soft pulse
    cx,cy,r,t_on,t_off=ring
    if t<t_on or t>t_off+0.4: return img
    x,y,w,h=crop; sx=W/w
    px=(cx-x)*sx; py=(cy-y)*(H/h); pr=r*sx
    draw=min(1,(t-t_on)/0.7); draw=draw*draw*(3-2*draw)
    fade=1.0 if t<=t_off else max(0,1-(t-t_off)/0.4)
    pulse=1+0.04*np.sin((t-t_on)*2*np.pi/1.4) if draw>=1 else 1
    rr=pr*pulse
    over=img.copy()
    S=4  # sub-pixel precision for the AA ellipse
    ctr=(int(px*(1<<S)),int(py*(1<<S))); ax=(int(rr*(1<<S)),int(rr*(1<<S)))
    end=-90+360*draw
    cv2.ellipse(over,ctr,ax,0,-90,end,(140,200,240),9,cv2.LINE_AA,S)   # soft halo
    over=cv2.GaussianBlur(over,(0,0),3)
    cv2.ellipse(over,ctr,ax,0,-90,end,(95,180,232),4,cv2.LINE_AA,S)    # gold line
    a=0.95*fade
    return cv2.addWeighted(over,a,img,1-a,0)

_pair={}
def _pair_info(pa,pb):
    """fixed top band (rows that do not move) and the scroll step in pixels between two captured frames"""
    k=(pa,pb)
    if k in _pair: return _pair[k]
    A=load(pa); B=load(pb)
    ga=cv2.cvtColor(A,cv2.COLOR_BGR2GRAY); gb=cv2.cvtColor(B,cv2.COLOR_BGR2GRAY)
    h,w=ga.shape
    sc=4
    ra=cv2.resize(ga[h//2:,w//8:w*7//8].astype(np.float32),None,fx=1/sc,fy=1/sc,interpolation=cv2.INTER_AREA)
    rb=cv2.resize(gb[h//2:,w//8:w*7//8].astype(np.float32),None,fx=1/sc,fy=1/sc,interpolation=cv2.INTER_AREA)
    win=cv2.createHanningWindow(ra.shape[::-1],cv2.CV_32F)
    (sx,sy),resp=cv2.phaseCorrelate(ra,rb,win)
    dy=-sy*sc if (resp>0.05 and abs(sx)<1.5) else 0.0     # content moves up by dy pixels from A to B
    band=0
    if abs(dy)>=0.5:
        d=int(round(dy)); top=int(h*0.45)
        A16=ga[:top+abs(d)+2].astype(np.int16); B16=gb[:top].astype(np.int16)
        direct=np.abs(A16[:top]-B16).mean(axis=1)
        if d>0: moved=np.abs(A16[d:d+top]-B16).mean(axis=1)
        else: moved=np.concatenate([np.full(-d,99.0),np.abs(A16[:top+d]-B16[-d:]).mean(axis=1)])
        fixed=direct<=moved+0.05
        # the band ends at the last row of the top block that stays put
        r=0
        for i in range(top):
            if fixed[i]: r=i+1
            elif i-r>12: break
        band=r
    if len(_pair)>400: _pair.clear()
    _pair[k]=(band,dy); return band,dy
def smooth_frame(src,f):
    """a scroll position between two captured frames: the page slid by the fraction, the fixed band kept"""
    n=len(src); f=max(0.0,min(n-1.0,f)); i=int(f); fr=f-i
    if i>=n-1 or fr<1e-3: return load(src[min(i,n-1)])
    A=load(src[i]); B=load(src[i+1])
    band,dy=_pair_info(src[i],src[i+1])
    if abs(dy)<0.5: return A if fr<0.5 else B
    h,w=A.shape[:2]
    out=A.copy()
    ra=A[band:]; rb=B[band:]; hh=h-band
    s_up=fr*dy; s_dn=(1-fr)*dy
    Ma=np.float32([[1,0,0],[0,1,-s_up]]); Mb=np.float32([[1,0,0],[0,1,s_dn]])
    wa=cv2.warpAffine(ra,Ma,(w,hh),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    wb=cv2.warpAffine(rb,Mb,(w,hh),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    if dy>0:
        cut=max(0,hh-int(np.ceil(s_up))-2); reg=wa; reg[cut:]=wb[cut:]
    else:
        cut=min(hh,int(np.ceil(-s_up))+2); reg=wa; reg[:cut]=wb[:cut]
    out[band:]=reg
    # the round back-to-top button stays where it is (bottom right, fixed)
    kk=w/1440.0; x0=int(1378*kk); y0=int(735*kk)
    if y0<h: out[y0:,x0:]=A[y0:,x0:] if fr<0.5 else B[y0:,x0:]
    return out
def frame(clips,t):
    act=[c for c in clips if c['s']<=t<c['e']]
    if len(act)==1 and not act[0].get('fin') and not act[0].get('fout'):
        return render_clip(act[0],t)          # one picture, no fade: no float pass
    img=None
    for c in clips:
        if not (c['s']<=t<c['e']): continue
        f=render_clip(c,t).astype(np.float32)
        g=1.0
        if c.get('fin'): g=min(g,(t-c['s'])/c['fin'])
        if c.get('fout'): g=min(g,(c['e']-t)/c['fout'])
        g=max(0,min(1,g)); f*=g
        xin=c.get('xin',0)
        if img is None or not xin: img=f
        else:
            a=max(0,min(1,(t-c['s'])/xin)); a=a*a*(3-2*a)
            img=img*(1-a)+f*a
    if img is None: img=np.zeros((H,W,3),np.float32)
    return np.clip(img,0,255).astype(np.uint8)
def render(clips,dur,out,audio=None,audio_args=None,lift=True,start=0.0):
    n=int(round(dur*FPS))
    cmd=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-']
    if audio: cmd+=audio
    cmd+=['-map','0:v']+(['-map','1:a'] if audio else [])
    cmd+=['-c:v','libx264','-preset','medium','-crf','15' if W>=3840 else '17','-pix_fmt','yuv420p','-profile:v','high','-tune','film','-movflags','+faststart']
    cmd+=(audio_args or [])+['-t',f'{dur:.3f}',out]
    p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    for i in range(n):
        t=start+i/FPS
        f=frame(clips,t)
        if lift: f=cv2.LUT(f,LUT)
        p.stdin.write(f.tobytes())
    p.stdin.close(); p.wait()
    return p.returncode
def seq(d): return sorted(glob.glob(d+'/*.png')+glob.glob(d+'/*.jpg'))
